import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { KeyRound, Plus, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";
import { Badge, Card, PageHeader, Spinner } from "@/admin/components/ui";
import DataTable from "@/admin/components/data-table";
import { SelectField, TextField } from "@/admin/components/form-fields";
import { createUser, deleteUser, listUsers, resetUserPassword, updateUser } from "@/services";

const ROLE_OPTIONS = [
  { value: "editor", label: "Editor — can write and publish content" },
  { value: "admin", label: "Admin — content, enquiries and deletions" },
  { value: "super_admin", label: "Super admin — full access, including users" },
];

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "Never";

const Modal = ({ title, onClose, children }) => (
  <>
    <div className="fixed inset-0 z-40 bg-ink/40" onClick={onClose} aria-hidden="true" />
    <div
      role="dialog"
      aria-label={title}
      className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-ink/10 bg-white"
    >
      <header className="flex items-center justify-between gap-4 border-b border-ink/10 p-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="cursor-pointer rounded-md p-1.5 transition-colors hover:bg-neutral-100"
        >
          <X className="size-5" />
        </button>
      </header>
      <div className="p-5">{children}</div>
    </div>
  </>
);

const Users = () => {
  const currentUser = useSelector((state) => state.auth.user);
  const [result, setResult] = useState({ data: [], currentPage: 1, totalPages: 1, totalCount: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [resetting, setResetting] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "editor" });
  const [newPassword, setNewPassword] = useState("");

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setResult(await listUsers({ page, limit: 20 }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load users");
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      await createUser(newUser);
      toast.success("User created");
      setIsCreating(false);
      setNewUser({ name: "", email: "", password: "", role: "editor" });
      load();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not create the user");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      await resetUserPassword(resetting.id, newPassword);
      // Worth saying out loud: the server revokes every refresh token on a
      // password change, so the user is signed out everywhere.
      toast.success(`Password reset. ${resetting.name} has been signed out of all devices.`);
      setResetting(null);
      setNewPassword("");
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not reset the password");
    } finally {
      setIsSaving(false);
    }
  };

  const changeRole = async (user, role) => {
    try {
      await updateUser(user.id, { role });
      toast.success("Role updated");
      load();
    } catch (requestError) {
      // the server refuses to demote the last super admin, and that message is
      // worth showing verbatim
      toast.error(requestError.response?.data?.message || "Could not change the role");
    }
  };

  const toggleActive = async (user) => {
    try {
      await updateUser(user.id, { isActive: !user.isActive });
      toast.success(user.isActive ? "User deactivated" : "User activated");
      load();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not update the user");
    }
  };

  const remove = async (user) => {
    if (!window.confirm(`Delete ${user.name}? This cannot be undone.`)) return;
    try {
      await deleteUser(user.id);
      toast.success("User deleted");
      load();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not delete the user");
    }
  };

  const columns = [
    {
      key: "name",
      header: "User",
      render: (row) => (
        <div>
          <p className="font-medium">
            {row.name}
            {row.id === currentUser?.id && (
              <span className="ml-2 text-xs font-normal text-ink/45">(you)</span>
            )}
          </p>
          <p className="text-xs text-ink/55">{row.email}</p>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (row) => (
        <select
          value={row.role}
          // the server blocks changing your own role; disabling it here avoids
          // offering an action that is guaranteed to fail
          disabled={row.id === currentUser?.id}
          onChange={(event) => changeRole(row, event.target.value)}
          onClick={(event) => event.stopPropagation()}
          className="cursor-pointer rounded-md border border-ink/15 px-2 py-1 text-xs font-medium capitalize outline-none focus-visible:border-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.value.replace(/_/g, " ")}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "isActive",
      header: "Status",
      render: (row) => (
        <Badge tone={row.isActive ? "success" : "danger"}>
          {row.isActive ? "Active" : "Deactivated"}
        </Badge>
      ),
    },
    {
      key: "lastLoginAt",
      header: "Last signed in",
      hideOnMobile: true,
      render: (row) => <span className="text-ink/60">{formatDate(row.lastLoginAt)}</span>,
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      render: (row) => (
        <div className="flex justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setResetting(row)}
            aria-label={`Reset password for ${row.name}`}
            className="cursor-pointer rounded-md border border-ink/15 p-1.5 transition-colors hover:border-ink"
          >
            <KeyRound className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleActive(row)}
            disabled={row.id === currentUser?.id}
            className="cursor-pointer rounded-md border border-ink/15 px-2.5 py-1.5 text-xs font-semibold transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            {row.isActive ? "Deactivate" : "Activate"}
          </button>
          <button
            type="button"
            onClick={() => remove(row)}
            disabled={row.id === currentUser?.id}
            aria-label={`Delete ${row.name}`}
            className="cursor-pointer rounded-md border border-ink/15 p-1.5 text-red-600 transition-colors hover:border-red-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Users"
        description="Who can sign in to this panel, and what they are allowed to do."
        action={
          <button
            type="button"
            onClick={() => setIsCreating(true)}
            className="flex cursor-pointer items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-muted"
          >
            <Plus className="size-4" /> New user
          </button>
        }
      />

      <Card>
        <DataTable
          columns={columns}
          rows={result.data}
          isLoading={isLoading}
          error={error}
          onRetry={load}
          pagination={result}
          onPageChange={setPage}
          emptyTitle="No users"
          emptyDescription="Create a user so your team can sign in."
        />
      </Card>

      {isCreating && (
        <Modal title="New user" onClose={() => setIsCreating(false)}>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <TextField
              label="Name"
              name="name"
              required
              value={newUser.name}
              onChange={(value) => setNewUser((c) => ({ ...c, name: value }))}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              required
              value={newUser.email}
              onChange={(value) => setNewUser((c) => ({ ...c, email: value }))}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              required
              minLength={8}
              value={newUser.password}
              onChange={(value) => setNewUser((c) => ({ ...c, password: value }))}
              hint="At least 8 characters. Share it with them securely, not by email."
            />
            <SelectField
              label="Role"
              name="role"
              value={newUser.role}
              onChange={(value) => setNewUser((c) => ({ ...c, role: value }))}
              options={ROLE_OPTIONS}
            />
            <button
              type="submit"
              disabled={isSaving}
              className="mt-2 flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-ink text-sm font-semibold text-white transition-colors hover:bg-ink-muted disabled:opacity-60"
            >
              {isSaving && <Spinner />}
              Create user
            </button>
          </form>
        </Modal>
      )}

      {resetting && (
        <Modal title={`Reset password for ${resetting.name}`} onClose={() => setResetting(null)}>
          <form onSubmit={handleReset} className="flex flex-col gap-4">
            <TextField
              label="New password"
              name="newPassword"
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={setNewPassword}
              hint="They will be signed out of every device."
            />
            <button
              type="submit"
              disabled={isSaving}
              className="mt-2 flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-ink text-sm font-semibold text-white transition-colors hover:bg-ink-muted disabled:opacity-60"
            >
              {isSaving && <Spinner />}
              Reset password
            </button>
          </form>
        </Modal>
      )}
    </>
  );
};

export default Users;
