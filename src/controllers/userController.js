import createHttpError from 'http-errors';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const updateUserAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      throw createHttpError(400, 'No file');
    }

    const uploaded = await saveFileToCloudinary(req.file.buffer, req.user._id);

    req.user.avatar = uploaded.secure_url;
    await req.user.save();

    res.status(200).json({
      url: uploaded.secure_url,
    });
  } catch (error) {
    next(error);
  }
};
