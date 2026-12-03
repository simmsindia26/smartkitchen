import api from "./api";

const getProducts = (params?: any) => {
  return api.get("/products", {
    params,
  });
};

const getProduct = (slug: string) => {
  return api.get(`/products/${slug}`);
};

const getFeaturedProducts = () => {
  return api.get("/products/featured");
};

const getProductsByFestival = (festivalId: string) => {
  return api.get(`/products/festival/${festivalId}`);
};

const getProductsByBrand = (brandId: string) => {
  return api.get(`/products/brand/${brandId}`);
};

export default {
  getProducts,
  getProduct,
  getFeaturedProducts,
  getProductsByFestival,
  getProductsByBrand,
};