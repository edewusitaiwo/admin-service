import catchAsync from './utils/catchAsync.js';
import AppError from './utils/appError.js';

import { getMonthlySale } from './services/orderService.js';

export const getMonthlySales = catchAsync(async (req, res, next) => {
  const token = req.headers.authorization.split(' ')[1];

  const sales = await getMonthlySale(token);

  res.status(200).json({
    status: 'success',
    data: {
      sales,
    },
  });
});
