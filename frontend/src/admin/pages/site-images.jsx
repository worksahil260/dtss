import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw, RotateCcw, Upload } from "lucide-react";
import { toast } from "react-toastify";
import { Badge, Card, ErrorBlock, LoadingBlock, PageHeader, Spinner } from "@/admin/components/ui";
import { clearSiteImage, listSiteImages, setSiteImage, syncSiteImageSlots } from "@/services";
import { siteImageSlots } from "@/config/site-image-slots";
import resolveImageUrl from "@/utils/resolve-image-url";

// One image slot: shows what is currently rendering, and lets it be replaced
// or reverted.
const ImageSlot = ({ image, onChanged }) => {
  const [isBusy, setIsBusy] = useState(false);
  const fileInputRef = useRef(null);

  const hasOverride = Boolean(image.override);

  // `resolved` is stored deployment-agnostic, so it has to be turned into a
  // real URL before it can go in a src attribute.
  const previewUrl = resolveImageUrl(image.resolved);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsBusy(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const { image: updated } = await setSiteImage(image.id, formData);
      onChanged(updated);
      toast.success(`${image.label} updated`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update the image");
    } finally {
      setIsBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRevert = async () => {
    if (!window.confirm(`Revert "${image.label}" to the original image?`)) return;

    setIsBusy(true);
    try {
      const { image: updated } = await clearSiteImage(image.id);
      onChanged(updated);
      toast.success("Reverted to the original");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not revert");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <li className="overflow-hidden rounded-lg border border-ink/10 bg-white">
      <div className="relative aspect-[16/10] bg-neutral-100">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={image.altText || image.label}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-ink/40">
            No image
          </div>
        )}

        {/* a replaced image must be obvious at a glance, so the ones still
            showing placeholder artwork are easy to find */}
        {hasOverride && (
          <span className="absolute top-2 right-2">
            <Badge tone="success">Replaced</Badge>
          </span>
        )}
      </div>

      <div className="p-3">
        <p className="truncate text-sm font-medium" title={image.label}>
          {image.label}
        </p>
        <p className="mt-0.5 truncate font-mono text-xs text-ink/45" title={image.imageKey}>
          {image.imageKey}
        </p>

        <div className="mt-3 flex gap-1.5">
          <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-ink/15 px-2 py-1.5 text-xs font-semibold transition-colors hover:border-ink">
            {isBusy ? <Spinner className="size-3" /> : <Upload className="size-3.5" />}
            Replace
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              onChange={handleUpload}
              disabled={isBusy}
              className="hidden"
            />
          </label>

          {hasOverride && (
            <button
              type="button"
              onClick={handleRevert}
              disabled={isBusy}
              aria-label={`Revert ${image.label}`}
              className="cursor-pointer rounded-md border border-ink/15 px-2 py-1.5 transition-colors hover:border-ink disabled:opacity-40"
            >
              <RotateCcw className="size-3.5" />
            </button>
          )}
        </div>
      </div>
    </li>
  );
};

const SiteImages = () => {
  const [groups, setGroups] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { groups: result } = await listSiteImages();
      setGroups(result || {});
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load site images");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Registers every slot the build declares. Run after a deploy that adds new
  // images — the list then builds itself from the site rather than from a list
  // maintained by hand.
  const sync = async () => {
    setIsSyncing(true);
    try {
      const { synced } = await syncSiteImageSlots(siteImageSlots);
      toast.success(`${synced} image slots synced`);
      load();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not sync the image slots");
    } finally {
      setIsSyncing(false);
    }
  };

  const total = Object.values(groups).reduce((sum, items) => sum + items.length, 0);
  const replaced = Object.values(groups)
    .flat()
    .filter((image) => image.override).length;

  if (isLoading) return <LoadingBlock label="Loading site images" />;
  if (error) return <ErrorBlock message={error} onRetry={load} />;

  return (
    <>
      <PageHeader
        title="Site images"
        description={
          total
            ? `${replaced} of ${total} replaced. The rest are still showing the original artwork.`
            : "Register the website's image slots to start replacing them."
        }
        action={
          <button
            type="button"
            onClick={sync}
            disabled={isSyncing}
            className="flex cursor-pointer items-center gap-2 rounded-md border border-ink/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink disabled:opacity-60"
          >
            {isSyncing ? <Spinner /> : <RefreshCw className="size-4" />}
            {total ? "Re-sync slots" : `Register ${siteImageSlots.length} slots`}
          </button>
        }
      />

      {total === 0 ? (
        <Card className="p-10 text-center">
          <h2 className="text-base font-semibold">No image slots registered yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
            The website has {siteImageSlots.length} images that are not part of blogs, case studies
            or the gallery — hero banners, industry cards, service icons. Register them and you can
            replace any of them here.
          </p>
        </Card>
      ) : (
        Object.entries(groups).map(([groupName, images]) => (
          <section key={groupName} className="mb-8">
            <h2 className="mb-3 text-sm font-semibold tracking-wide text-ink/50 uppercase">
              {groupName}
              <span className="ml-2 font-normal normal-case">({images.length})</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {images.map((image) => (
                <ImageSlot
                  key={image.id}
                  image={image}
                  onChanged={(updated) =>
                    setGroups((current) => ({
                      ...current,
                      [groupName]: current[groupName].map((item) =>
                        item.id === updated.id ? updated : item
                      ),
                    }))
                  }
                />
              ))}
            </ul>
          </section>
        ))
      )}
    </>
  );
};

export default SiteImages;
