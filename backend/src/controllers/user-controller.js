const { StatusCodes } = require("http-status-codes");
const ApiRes = require("../utils/api-response");
const catchAsync = require("../utils/catch-async");
const { userService } = require("../services");

exports.create = catchAsync(async (req, res) => {
  const user = await userService.createUser(req.body);
  res
    .status(StatusCodes.CREATED)
    .json(new ApiRes(StatusCodes.CREATED, true, "User created", { user }));
});

exports.list = catchAsync(async (req, res) => {
  // req.query has already been validated and type-converted by the validate
  // middleware, so page and limit are numbers here, not strings
  const result = await userService.listUsers(req.query);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Users", result));
});

exports.getOne = catchAsync(async (req, res) => {
  const user = await userService.getUser(req.params.id);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "User", { user }));
});

exports.update = catchAsync(async (req, res) => {
  // req.user is passed so the service can apply the "not to yourself" rules
  const user = await userService.updateUser(req.params.id, req.body, req.user);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "User updated", { user }));
});

exports.resetPassword = catchAsync(async (req, res) => {
  await userService.resetPassword(req.params.id, req.body.newPassword);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "Password reset", null));
});

exports.remove = catchAsync(async (req, res) => {
  await userService.deleteUser(req.params.id, req.user);
  res.status(StatusCodes.OK).json(new ApiRes(StatusCodes.OK, true, "User deleted", null));
});
