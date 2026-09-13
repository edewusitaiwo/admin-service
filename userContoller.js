import catchAsync from './utils/catchAsync.js';
import AppError from './utils/appError.js';
import { getMonthlyUserService } from './services/userService.js';

export const getMonthlyUsers = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const users = await getMonthlyUserService(token);

  res.status(200).json({
    status: 'success',
    data: {
      users,
    },
  });
});
