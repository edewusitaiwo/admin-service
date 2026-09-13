import axios from 'axios';
import AppError from '../utils/appError.js';

export const getReviewDashboard = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.REVIEW_SERVICE_URL}/api/v1/reviews/admin/dashboard`,
      {
        params: query,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data.data;
  } catch (err) {
    if (err)
      throw new AppError(
        'You do not have permision to perform this action',
        403,
      );
  }
};
export const getReviews = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.REVIEW_SERVICE_URL}/api/v1/reviews`,
      {
        params: query,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data.data;
  } catch (err) {
    if (err)
      throw new AppError(
        'You do not have permision to perform this action',
        403,
      );
  }
};

export const getHighestRatedProducts = async (query, token) => {
  const { data } = await axios.get(
    `${process.env.REVIEW_SERVICE_URL}/api/v1/reviews/admin/highest-rated-products`,
    {
      params: query,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data.data;
};

export const getReview = async (id, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.REVIEW_SERVICE_URL}/api/v1/reviews/product/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    if (err) throw new AppError('Product not found', 404);
  }
};
