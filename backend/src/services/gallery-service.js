const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { ContentService } = require("./content-service");
const { GalleryAlbumRepo, GalleryImageRepo } = require("../repositories");
const fileService = require("./file-service");

const albumRepo = new GalleryAlbumRepo();
const imageRepo = new GalleryImageRepo();

class GalleryService extends ContentService {
  constructor() {
    super(albumRepo, "Album");
  }

  // ---------- public ----------
  async listPublishedAlbums(query) {
    const [albums, years] = await Promise.all([
      this.repo.listPublished({ ...query, include: albumRepo.withImages() }),
      albumRepo.distinctYears(),
    ]);
    return { ...albums, years };
  }

  async getPublishedAlbum(slug) {
    return this.getPublishedBySlug(slug, albumRepo.withImages());
  }

  // ---------- admin: images ----------
  async addImage(albumId, { multerFile, imageUrl, altText, caption }, actingUserId) {
    const album = await this.getById(albumId);

    let fileId = null;

    if (multerFile) {
      const file = await fileService.saveUploadedFile(multerFile, {
        purpose: "image",
        uploadedBy: actingUserId,
      });
      fileId = file.id;
    }

    // one or the other must be present, or the row renders as a broken image
    if (!fileId && !imageUrl) {
      throw new AppError("Provide an image file or an image URL", StatusCodes.BAD_REQUEST);
    }

    return imageRepo.create({
      albumId,
      fileId,
      imageUrl: imageUrl || null,
      // an image with no alt text is inaccessible, so the album title is used
      // as a floor rather than leaving it empty
      altText: altText || album.title,
      caption: caption || null,
      sortOrder: await imageRepo.nextSortOrder(albumId),
    });
  }

  async updateImage(imageId, payload) {
    const image = await imageRepo.get(imageId);
    if (!image) throw new AppError("Image not found", StatusCodes.NOT_FOUND);
    await imageRepo.update(imageId, payload);
    return imageRepo.get(imageId);
  }

  async removeImage(imageId) {
    const image = await imageRepo.get(imageId);
    if (!image) throw new AppError("Image not found", StatusCodes.NOT_FOUND);

    // delete the underlying upload too, otherwise the uploads folder grows
    // forever with files nothing references
    if (image.fileId) await fileService.deleteFile(image.fileId).catch(() => {});

    await imageRepo.destroy(imageId);
    return true;
  }

  // drag-and-drop reorder sends the full ordered list of ids
  async reorderImages(albumId, orderedIds) {
    await this.getById(albumId);
    return imageRepo.reorder(albumId, orderedIds);
  }

  async listImages(albumId) {
    await this.getById(albumId);
    return imageRepo.listForAlbum(albumId);
  }
}

module.exports = new GalleryService();
