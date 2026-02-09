

import axios from "axios";
import type { ProductApiResponse } from "../Context/AddType";
import type { CarModelApiResponse } from "../Model/CarModel";

const BASE_URL = "http://localhost:5121/api/";

export const createCommonApi = <T>(endpoints: {
 getAllMaster:string
  getAll: string;
  add: string;
  update: string;
  delete: string;
}) => ({
//   getAll: (params?: Record<string, any>) =>
//     axios.get<T[]>(`${BASE_URL}${endpoints.getAll}`, { params }),

//   getAll: (data?: Record<string, any>) =>
//   axios.post<any[]>(`${BASE_URL}${endpoints.getAll}`, data),

getAll: (data?: Record<string, any>) =>
  axios.post<ProductApiResponse>(`${BASE_URL}${endpoints.getAll}`, data),


getAllMaster: (data?: Record<string, any>) =>
  axios.post<CarModelApiResponse>(`${BASE_URL}${endpoints.getAll}`, data),



  add: (data: T) =>
    axios.post<T>(`${BASE_URL}${endpoints.add}`, data),

  update: ( data: T) =>
     axios.post<T>(`${BASE_URL}${endpoints.update}`, data),
// update: (id: number, data: T) =>
//   axios.put<T>(`${BASE_URL}?ID=${id}`, data),


delete: (prod: T) =>
  axios.post(`${BASE_URL}${endpoints.delete}`, {
    data: { Product_Id: prod } 
  })


});


