import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/components/layout/logo";
import { Spinner } from "@/admin/components/ui";
import frontend_paths from "@/config/frontend-route-paths";
import { LoginUser } from "@/store/auth";
import { trackLogin } from "@/utils/gtm";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    // clear the previous failure as soon as they start correcting it
    if (error) setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await dispatch(LoginUser(form)).unwrap();

      // After unwrap(), never before: a rejected login throws above this line,
      // so a failed attempt can never be counted as a sign-in. No part of
      // `form` is passed — the event records that a login happened and how,
      // not who or with what.
      trackLogin("password");

      toast.success("Signed in");

      // AuthGuard records where the user was headed before being bounced here,
      // so they land back there rather than always on the dashboard
      const destination = location.state?.from?.pathname || frontend_paths.ADMIN_DASHBOARD;
      navigate(destination, { replace: true });
    } catch (rejected) {
      // shown inline rather than only as a toast: a toast disappears, and the
      // reason you could not sign in is worth keeping on screen
      setError(rejected?.message || "Unable to sign in. Please check your details.");
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8 flex justify-center">
        <Logo />
      </div>

      <div className="rounded-xl border border-ink/10 bg-white p-8">
        <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-ink/60">Access the DTSS content management panel.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              value={form.email}
              onChange={handleChange}
              placeholder="name@dtss.in"
              required
              className="h-11 rounded-md border-ink/15"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
              className="h-11 rounded-md border-ink/15"
            />
          </div>

          {error && (
            // role="alert" so a screen reader announces the failure rather than
            // leaving the user wondering why nothing happened
            <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-ink text-sm font-semibold text-white transition-colors hover:bg-ink-muted disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading && <Spinner />}
            {isLoading ? "Signing in" : "Sign in"}
          </button>
        </form>
      </div>

      <p className="mt-6 text-center text-xs text-ink/50">
        Accounts are created by an administrator. Contact your administrator if you need access.
      </p>
    </div>
  );
};

export default Login;
