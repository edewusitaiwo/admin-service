import catchAsync from './utils/catchAsync.js';

const safeFetch = async (promise) => {
  try {
    return await promise;
  } catch (err) {
    console.log('failed');
    return null;
  }
};

import {
  createProduct,
  deleteProduct,
  getAdminCategories,
  getAdminProducts,
  getProduct,
  getProductDashboard,
  updateProduct,
} from './services/productService.js';
import {
  getMonthlyUserService,
  getUser,
  getUserDashboard,
} from './services/userService.js';
import {
  getHighestRatedProducts,
  getReview,
  getReviewDashboard,
  getReviews,
} from './services/reviewService.js';
import {
  confirmDeliveryOrder,
  confirmOrder,
  getMonthlySale,
  getOrder,
  getOrderDashboard,
  getOrders,
  getTopSellingProducts,
  proccessOrder,
  shipOrder,
} from './services/orderService.js';
import {
  getMonthlyRevenues,
  getPaymentDashboard,
} from './services/paymentService.js';

export const getDashBoard = catchAsync(async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  const [
    users,
    monthlyUsers,
    orders,
    payments,
    monthlySales,
    topSellingProducts,
    highestRatedProducts,
    monthlyRevenue,
  ] = await Promise.all([
    safeFetch(getUserDashboard(req.query, token)),
    safeFetch(getMonthlyUserService(req.query, token)),
    safeFetch(getOrderDashboard(req.query, token)),
    safeFetch(getPaymentDashboard(req.query, token)),
    safeFetch(getMonthlySale(req.query, token)),
    safeFetch(getTopSellingProducts(req.query, token)),
    safeFetch(getHighestRatedProducts(req.query, token)),
    safeFetch(getMonthlyRevenues(req.query, token)),
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      users,
      orders,
      payments,
      monthlySales,
      topSellingProducts,
      highestRatedProducts,
      monthlyRevenue,
      monthlyUsers,
    },
  });
});

export const getAdminAllProducts = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getAdminProducts(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getAllCategories = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getAdminCategories(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getAllMonthlySale = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getMonthlySale(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getAllReviewDashboard = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getReviewDashboard(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getAllReviews = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getReviews(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getPaymentsDashboard = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getPaymentDashboard(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getMonthlyRevenue = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getMonthlyRevenues(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getTopSellingsProducts = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getTopSellingProducts(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getHighestRatingProducts = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getHighestRatedProducts(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getSingleProduct = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getProduct(req.params.id, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getSingleOrder = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getOrder(req.params.id, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getAllOrders = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getOrders(req.query, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getSingleUser = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getUser(req.params.id, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const orderConfirm = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await confirmOrder(req.params.orderId, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const orderProcess = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await proccessOrder(req.params.orderId, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const orderShip = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await shipOrder(req.params.orderId, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const orderConfirmDelivery = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await confirmDeliveryOrder(req.params.orderId, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const getSingleReview = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await getReview(req.params.id, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const createNewProduct = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const data = await createProduct(req.body, req.files, token);

  res.status(200).json({
    status: 'success',
    data,
  });
});

export const updateSingleProduct = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const product = await updateProduct(
    req.params.id,
    req.body,
    req.files,
    token,
  );

  res.status(200).json({
    status: 'success',
    data: {
      product,
    },
  });
});

export const deleteSingleProduct = catchAsync(async (req, res) => {
  const token = req.headers.authorization.split(' ')[1];

  const response = await deleteProduct(req.params.id, token);

  res.status(200).json({
    status: 'success',
    response,
  });
});
