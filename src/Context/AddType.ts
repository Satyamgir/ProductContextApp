
export const LOAD_PRODUCTS = "LOAD_PRODUCTS";
export const LOAD_MODLES = "LOAD_MODELS";
export const ADD_PRODUCTS= "ADD_PRODUCTS";
export const UPDATE_PRODUCTS = "UPDATE_PRODUCTS";
export const DELETE_PRODUCTS = "DELETE_PRODUCTS";
export const SET_SELECTED_PRODUCTS = "SET_SELECTED_PRODUCTS";


export interface ProductColumn{
     Col_Id: number;
  Col_Name: string;
  Col_Type: "C" | "N" | "D";
}

export type ProductRow = Record<string, any>;

export interface ProductApiResponse {
  [x: string]: never[];
  columnList: ProductColumn[];
  dataList: ProductRow[];
}

