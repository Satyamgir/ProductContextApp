import { createCommonApi } from "./commonApi";
import type { Model } from "../Model/CarModel";

export const CarModelApi = createCommonApi<Model>({
  getAll: "Product/productMasterList",
  add: "Model/SaveModel",
  update: "Model/UpdateModel",
  delete: "Model/DeleteModel"
});