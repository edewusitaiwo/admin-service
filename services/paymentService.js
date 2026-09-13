import axios from 'axios';
import AppError from '../utils/appError.js';

export const getPaymentDashboard = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.PAYMENT_SERVICE_URL}/api/v1/payments/admin/dashboard`,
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
export const getMonthlyRevenues = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.PAYMENT_SERVICE_URL}/api/v1/payments/admin/analytics/monthly-revenue`,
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
