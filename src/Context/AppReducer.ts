

// import * as types from "./AddType";

// export const AppReducer = (state: any, action: any) => {
//     console.log(state,'state')
//   switch (action.type) {
//     case types.LOAD_PRODUCTS:
//       return { ...state, products: action.payload };

//     case types.LOAD_MODLES:
//       return { ...state, models: action.payload };

//     case types.ADD_PRODUCTS:
//       return { ...state, employees: [...state.products, action.payload] };

//     case types.UPDATE_PRODUCTS:
//       return {
//         ...state,
//         products: state.products.map((e: any) =>
//           e.id === action.payload.id ? action.payload : e
//         )
//       };

//     case types.DELETE_PRODUCTS:
//       return {
//         ...state,
//         products: state.products.filter((e: any) => e.id !== action.payload)
//       };
//         case types.SET_SELECTED_PRODUCTS:
//         return {
//             ...state,
//             selectproduct: action.payload
//         };

//     default:
//       return state;
//   }
// };
import * as types from "./AddType";

export const AppReducer = (state: any, action: any) => {
  switch (action.type) {

    case types.LOAD_PRODUCTS:
      return {
        ...state,
        products: action.payload
      };

    case types.ADD_PRODUCTS:
      return {
        ...state,
        products: [...state.products, action.payload]
      };

    case types.UPDATE_PRODUCTS:
      return {
        ...state,
        products: state.products.map((p: any) =>
          p.Product_Id === action.payload.Product_Id
            ? action.payload
            : p
        )
      };

    case types.DELETE_PRODUCTS:
      return {
        ...state,
        products: state.products.filter(
          (p: any) => p.Product_Id !== action.payload
        )
      };

    case types.SET_SELECTED_PRODUCTS:
      return {
        ...state,
        selectproduct: action.payload
      };

    case types.LOAD_MODLES:
      return {
        ...state,
        models: action.payload
      };

    default:
      return state;
  }
};


