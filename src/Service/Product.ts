
import { createCommonApi } from "./commonApi";
import type { Product } from "../Model/Product";

export const ProductApi = createCommonApi<Product>({
  getAll: "Product/getProductList",
  add: "Product/saveProduct",
  update: "Product/saveProduct",
  delete: "Product/saveProduct"
});
