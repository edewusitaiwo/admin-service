import axios from 'axios';
import AppError from '../utils/appError.js';

export const getUserDashboard = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.USER_SERVICE_URL}/api/v1/users/admin/dashboard`,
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

export const getMonthlyUserService = async (query, token) => {
  const { data } = await axios.get(
    `${process.env.USER_SERVICE_URL}/api/v1/users/admin/analytics/monthly-users`,
    {
      params: query,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data?.data;
};

export const getUser = async (id, token) => {
  const { data } = await axios.get(
    `${process.env.USER_SERVICE_URL}/api/v1/users/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data?.data;
};
