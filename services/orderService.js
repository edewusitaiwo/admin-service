import axios from 'axios';
import AppError from '../utils/appError.js';

export const getOrder = async (id, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/${id}`,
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
export const getOrders = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin`,
      {
        params: query,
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
export const confirmOrder = async (orderId, token) => {
  try {
    const { data } = await axios.patch(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/${orderId}/confirm`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    if (err) throw new AppError(err.message);
  }
};

export const proccessOrder = async (orderId, token) => {
  try {
    const { data } = await axios.patch(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/${orderId}/processed`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    if (err) throw new AppError(err.message);
  }
};

export const shipOrder = async (orderId, token) => {
  try {
    const { data } = await axios.patch(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/${orderId}/ship`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    if (err) throw new AppError(err.message);
  }
};

export const confirmDeliveryOrder = async (orderId, token) => {
  try {
    const { data } = await axios.patch(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/${orderId}/confirm-delivery`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    if (err) throw new AppError(err.message);
  }
};

export const getOrderDashboard = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/dashboard`,
      {
        params: query,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data?.data;
  } catch (err) {
    if (err)
      throw new AppError(
        'You do not have permision to perform this action',
        403,
      );
  }
};

export const getMonthlySale = async (query, token) => {
  const { data } = await axios.get(
    `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/analytics/monthly-sales`,
    {
      params: query,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data.data;
};

export const getTopSellingProducts = async (query, token) => {
  const { data } = await axios.get(
    `${process.env.ORDER_SERVICE_URL}/api/v1/orders/admin/analytics/top-selling-products`,
    {
      params: query,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data?.data;
};
