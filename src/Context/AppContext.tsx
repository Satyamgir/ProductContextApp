import { createContext, useReducer } from "react";
import { AppReducer } from "./AppReducer";
import * as types from "./AddType";
import { ProductApi } from "../Service/Product";

import type { Model } from "../Model/CarModel";
import type { Product } from "../Model/Product";
import type { ProductRow } from "./AddType";

export const AppContext = createContext<any>(null);

const initialState = {
  products: [] as ProductRow[],
  models: [] as Model[],
  selectproduct: null as ProductRow | null
};


const normalizeProduct = (e: any): ProductRow => ({
    
  Product_Id: e.Product_Id,
  Product_Name: e.Product_Name,
  Product_Description: e.Product_Description,
  Product_Qty: e.Product_Qty,
  Product_ModelId: e.Product_ModelId ?? e.Model_Id,
  Mode: "E",
  Active: e.Active ?? true
});

console.log(normalizeProduct,'normalizeProduct')
export const AppProvider = ({ children }: any) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

//   useEffect(() => {
//     ProductApi.getAll()
//       .then(res => {
//         const list = Array.isArray(res.data.dataList) ? res.data.dataList : [];
//         const normalized = list.map(normalizeProduct);
//         dispatch({ type: types.LOAD_PRODUCTS, payload: normalized });
//       })
//       .catch(err => console.error("Error loading products:", err));

//     CarModelApi.getAllMaster()
//       .then(res => {
//         const models: Model[] = res.data.productmasterlist ?? [];
//         dispatch({ type: types.LOAD_MODLES, payload: models });
//       })
//       .catch(err => console.error("Error loading models:", err));
//   }, []);
 const setProducts = (list: any[]) => {
    dispatch({
      type: types.LOAD_PRODUCTS,
      payload: list.map(normalizeProduct)
    });
  };

  const setModels = (models: Model[]) => {
    dispatch({
      type: types.LOAD_MODLES,
      payload: models
    });
  };


  const addProduct = async (prod: Product) => {
    try {
      const res = await ProductApi.add(prod); 
      const merged = {
        ...prod,
        Product_Id: res.data?.Product_Id ?? prod.Product_Id
      };

      const saved = normalizeProduct(merged);

      if (prod.Product_Id === 0) {
        dispatch({ type: types.ADD_PRODUCTS, payload: saved });
      } else  {
        dispatch({ type: types.UPDATE_PRODUCTS, payload: saved });
      }
     

      dispatch({ type: types.SET_SELECTED_PRODUCTS, payload: null });
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };


  const deleteProduct = async (prod: Product) => {
    try {
         const productid = {...prod,Mode:'C'}
      await ProductApi.delete(productid);
     
      dispatch({ type: types.DELETE_PRODUCTS, payload: productid });
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  
  const setSelectedProduct = (prod: ProductRow | null) => {
    dispatch({ type: types.SET_SELECTED_PRODUCTS, payload: prod });
  };

  return (
    <AppContext.Provider
      value={{
        products: state.products,
        models: state.models,
        selectproduct: state.selectproduct,
        setProducts,
        addProduct,
        setModels,
        deleteProduct,
        setSelectedProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
