import express from 'express';

import {
  getDashBoard,
  createNewProduct,
  deleteSingleProduct,
  getSingleProduct,
  updateSingleProduct,
  getTopSellingsProducts,
  getHighestRatingProducts,
  getAllReviews,
  getSingleReview,
  getPaymentsDashboard,
  getMonthlyRevenue,
  getSingleOrder,
  orderConfirm,
  orderProcess,
  orderShip,
  orderConfirmDelivery,
  getAllMonthlySale,
  getSingleUser,
  getAllOrders,
  getAllReviewDashboard,
  getAdminAllProducts,
  getAllCategories,
} from './controller.js';
import { protect, restrictTo } from './middelware.js';
import { getMonthlySales } from './orderController.js';
import { getMonthlyUsers } from './userContoller.js';
import upload from './multer/multer.js';

const router = express.Router();

router.route('/').get(getDashBoard);

router
  .route('/products')
  .get(getAdminAllProducts)
  .post(upload.array('images', 10), createNewProduct);

router.route('/products/categories').get(getAllCategories);

router
  .route('/orders/analytics/top-selling-products')
  .get(getTopSellingsProducts);

router.route('/orders/analytics/monthly-sales').get(getAllMonthlySale);

router.route('/users/analytics/monthly-users').get(getMonthlyUsers);

router.route('/payments/analytics/monthly-revenue').get(getMonthlyRevenue);

router.route('/reviews').get(getAllReviews);

router.route('/reviews/analytics').get(getAllReviewDashboard);

router.route('/payments').get(getPaymentsDashboard);

router
  .route('/reviews/analytics/highest-rated-products')
  .get(getHighestRatingProducts);

router.route('/orders/admin').get(protect, getAllOrders);

router.route('/orders/:orderId/confirm').patch(protect, orderConfirm);
router.route('/orders/:orderId/processed').patch(protect, orderProcess);
router.route('/orders/:orderId/ship').patch(protect, orderShip);
router
  .route('/orders/:orderId/confirm-delivery')
  .patch(protect, orderConfirmDelivery);

router.route('/reviews/product/:id').get(protect, getSingleReview);

router
  .route('/products/:id')
  .get(protect, getSingleProduct)
  .patch(upload.array('images', 10), updateSingleProduct)
  .delete(deleteSingleProduct);

router.route('/orders/:id').get(protect, getSingleOrder);

router.route('/users/:id').get(protect, getSingleUser);

export default router;
