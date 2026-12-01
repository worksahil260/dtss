const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const contentHandlers = require("./_content-controller");
const { documentService } = require("../services");

const base = contentHandlers(documentService, "Document group");

module.exports = {
  ...base,

  // ---- public ----
  // the whole compliance library, keyed by category — one request for the page
  publicAll: catchAsync(async (req, res) => {
    const categories = await documentService.listAllCategories();
    res
      .status(StatusCodes.OK)
      .json(new ApiRes(StatusCodes.OK, true, "Compliance documents", { categories }));
  }),

  publicByCategory: catchAsync(async (req, res) => {
    const groups = await documentService.listByCategory(req.params.category);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Document groups", { groups }));
  }),

  // ---- admin: groups ----
  // overrides the generic create/update: document groups have no slug
  create: catchAsync(async (req, res) => {
    const item = await documentService.createGroup(req.body, req.user.id);
    res
      .status(StatusCodes.CREATED)
      .json(new ApiRes(StatusCodes.CREATED, true, "Document group created", { item }));
  }),

  update: catchAsync(async (req, res) => {
    const item = await documentService.updateGroup(req.params.id, req.body, req.user.id);
    res
      .status(StatusCodes.OK)
      .json(new ApiRes(StatusCodes.OK, true, "Document group updated", { item }));
  }),

  // ---- admin: documents inside a group ----
  listDocuments: catchAsync(async (req, res) => {
    const documents = await documentService.listDocuments(req.params.id);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Documents", { documents }));
  }),

  addDocument: catchAsync(async (req, res) => {
    const document = await documentService.addDocument(
      req.params.id,
      { multerFile: req.file, ...req.body },
      req.user.id
    );
    res
      .status(StatusCodes.CREATED)
      .json(new ApiRes(StatusCodes.CREATED, true, "Document added", { document }));
  }),

  removeDocument: catchAsync(async (req, res) => {
    await documentService.removeDocument(req.params.documentId);
    res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Document deleted", null));
  }),
};
