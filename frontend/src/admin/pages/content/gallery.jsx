import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Trash2, Upload } from "lucide-react";
import { toast } from "react-toastify";
import ContentList, { statusColumn, titleColumn } from "@/admin/components/content-list";
import ContentForm from "@/admin/components/content-form";
import { ImageUrlField, TextAreaField, TextField } from "@/admin/components/form-fields";
import { Card, EmptyState, LoadingBlock, Spinner } from "@/admin/components/ui";
import {
  addAlbumImage,
  deleteAlbumImage,
  galleryApi,
  listAlbumImages,
  reorderAlbumImages,
} from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const BASE = frontend_paths.ADMIN_GALLERY;

export const GalleryList = () => (
  <ContentList
    title="Gallery"
    description="Photo albums shown on the gallery page."
    api={galleryApi}
    basePath={BASE}
    newLabel="New album"
    emptyTitle="No albums yet"
    emptyDescription="Create an album, then add photos to it."
    columns={[
      titleColumn("year"),
      {
        key: "images",
        header: "Photos",
        hideOnMobile: true,
        render: (row) => `${row.images?.length ?? 0}`,
      },
      statusColumn,
    ]}
  />
);

// Photo management for one album. Lives below the album form rather than on its
// own route, because adding photos is the main reason anyone opens an album —
// making it a second click would be the wrong default.
const AlbumImages = ({ albumId }) => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const fileInputRef = useRef(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const { images: list } = await listAlbumImages(albumId);
      setImages(list || []);
    } catch {
      toast.error("Could not load the album's photos");
    } finally {
      setIsLoading(false);
    }
  }, [albumId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setIsUploading(true);
    let uploaded = 0;

    // Uploaded one at a time rather than in parallel: each needs its own
    // sort_order from the server, and firing them together races for the same
    // position.
    for (const file of files) {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("altText", file.name.replace(/\.[^.]+$/, ""));

      try {
        await addAlbumImage(albumId, formData);
        uploaded += 1;
      } catch (error) {
        toast.error(`${file.name}: ${error.response?.data?.message || "upload failed"}`);
      }
    }

    if (uploaded) toast.success(`${uploaded} photo${uploaded === 1 ? "" : "s"} added`);
    setIsUploading(false);
    // reset so selecting the same file again still fires onChange
    if (fileInputRef.current) fileInputRef.current.value = "";
    load();
  };

  const remove = async (image) => {
    if (!window.confirm("Delete this photo? This cannot be undone.")) return;
    setBusyId(image.id);
    try {
      await deleteAlbumImage(image.id);
      setImages((current) => current.filter((item) => item.id !== image.id));
      toast.success("Photo deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete the photo");
    } finally {
      setBusyId(null);
    }
  };

  // Reorder sends the whole new order in one request, so the album is never
  // left half-reordered if something fails midway.
  const move = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;

    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    setImages(next); // optimistic — the drag feels instant

    try {
      await reorderAlbumImages(albumId, next.map((image) => image.id));
    } catch {
      toast.error("Could not save the new order");
      load(); // put it back the way the server has it
    }
  };

  return (
    <Card className="mt-6 p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-ink/50 uppercase">Photos</h2>
          <p className="mt-1 text-sm text-ink/60">
            {images.length} {images.length === 1 ? "photo" : "photos"} in this album
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-muted">
          {isUploading ? <Spinner /> : <Upload className="size-4" />}
          {isUploading ? "Uploading" : "Add photos"}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            multiple
            onChange={handleUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {isLoading ? (
        <LoadingBlock label="Loading photos" />
      ) : images.length === 0 ? (
        <EmptyState
          title="No photos yet"
          description="Add photos to this album. JPEG, PNG, WebP, GIF and SVG up to 5 MB each."
        />
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <li key={image.id} className="overflow-hidden rounded-lg border border-ink/10">
              <div className="aspect-[4/3] bg-neutral-100">
                <img
                  src={image.image}
                  alt={image.altText || ""}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-1 p-2">
                <div className="flex gap-0.5">
                  <button
                    type="button"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    aria-label="Move earlier"
                    className="cursor-pointer rounded px-1.5 py-1 text-xs transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => move(index, 1)}
                    disabled={index === images.length - 1}
                    aria-label="Move later"
                    className="cursor-pointer rounded px-1.5 py-1 text-xs transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => remove(image)}
                  disabled={busyId === image.id}
                  aria-label="Delete photo"
                  className="cursor-pointer rounded px-1.5 py-1 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-40"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};

const initialValues = {
  title: "",
  slug: "",
  year: "",
  description: "",
  coverImageUrl: "",
  status: "draft",
  publishedAt: null,
  sortOrder: 0,
};

export const GalleryForm = () => {
  const { id } = useParams();
  const isNew = id === "new";

  return (
    <>
      <ContentForm
        title="Gallery"
        basePath={BASE}
        api={galleryApi}
        initialValues={initialValues}
        renderFields={({ values, setValue }) => (
          <>
            <TextField
              label="Album title"
              name="title"
              required
              value={values.title}
              onChange={(value) => setValue("title", value)}
              placeholder="Annual Meet 2025"
            />
            <TextField
              label="Year"
              name="year"
              value={values.year}
              onChange={(value) => setValue("year", value)}
              placeholder="2025"
              hint="Groups albums under year tabs on the gallery page."
            />
            <TextAreaField
              label="Description"
              name="description"
              value={values.description}
              onChange={(value) => setValue("description", value)}
              rows={3}
            />
            <ImageUrlField
              label="Cover image"
              name="coverImageUrl"
              value={values.coverImageUrl}
              onChange={(value) => setValue("coverImageUrl", value)}
              hint="Optional. Falls back to the first photo in the album."
            />
          </>
        )}
      />

      {/* photos need an album id, so this appears only after the album exists */}
      {!isNew && <AlbumImages albumId={id} />}
    </>
  );
};
