import axios from 'axios';
import AppError from '../utils/appError.js';
import FormData from 'form-data';

export const getProductDashboard = async (query, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.PRODUCT_SERVICE_URL}/api/v1/products/admin/dashboard`,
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

export const getAdminProducts = async (query, token) => {
  const { data } = await axios.get(
    `${process.env.PRODUCT_SERVICE_URL}/api/v1/products/admin/all-products`,
    {
      params: query,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
};
export const getAdminCategories = async (query, token) => {
  const { data } = await axios.get(
    `${process.env.PRODUCT_SERVICE_URL}/api/v1/products/admin/categories`,
    {
      params: query,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data.data;
};

export const getProduct = async (id, token) => {
  try {
    const { data } = await axios.get(
      `${process.env.PRODUCT_SERVICE_URL}/api/v1/products/${id}`,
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

export const createProduct = async (body, files, token) => {
  const form = new FormData();

  // Product fields
  Object.entries(body || {}).forEach(([key, value]) => {
    form.append(key, value);
  });

  // Product images
  if (files?.length) {
    files.forEach((file) => {
      form.append('images', file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype,
      });
    });
  }

  try {
    const { data } = await axios.post(
      `${process.env.PRODUCT_SERVICE_URL}/api/v1/products`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    throw err;
  }
};

export const updateProduct = async (id, body, files, token) => {
  const form = new FormData();

  // -----------------------------
  // Product fields
  // -----------------------------
  Object.entries(body || {}).forEach(([key, value]) => {
    // Handle existingImages separately
    if (key === 'existingImages') return;

    if (Array.isArray(value)) {
      value.forEach((item) => form.append(key, item));
    } else {
      form.append(key, value);
    }
  });

  // -----------------------------
  // Existing images that were kept
  // -----------------------------
  const existingImages = body?.existingImages
    ? Array.isArray(body.existingImages)
      ? body.existingImages
      : [body.existingImages]
    : [];

  existingImages.forEach((image) => {
    form.append('existingImages', image);
  });

  // -----------------------------
  // New images
  // -----------------------------
  if (files?.length) {
    files.forEach((file) => {
      form.append('images', file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype,
      });
    });
  }

  try {
    const { data } = await axios.patch(
      `${process.env.PRODUCT_SERVICE_URL}/api/v1/products/${id}`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return data;
  } catch (err) {
    throw err;
  }
};

export const deleteProduct = async (id, token) => {
  try {
    const { data } = await axios.delete(
      ` ${process.env.PRODUCT_SERVICE_URL}/api/v1/products/${id}`,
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
