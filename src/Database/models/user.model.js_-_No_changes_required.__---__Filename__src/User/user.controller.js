import asyncHandler from "../middleware/asyncHandler.js";
import User from "../../Database/models/user.model.js";
import { httpStatusText } from "../utils/httpStatusText.js";

// Existing controller functions...

export const getAllUsers = asyncHandler(async (req, res, next) => {
  // Exclude password field from all users
  const users = await User.find({}, { password: 0 });

  return res.status(200).json({
    status: httpStatusText.SUCCESS,
    data: { users },
  });
});
