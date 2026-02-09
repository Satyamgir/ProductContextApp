import { useApp } from "../Context/useApp";
import { useEffect, useState } from "react";
import { CarModelApi } from "../Service/CarModel";
import "./ProductList.css"

const emptyProduct = {
  Product_Id: 0,
  Product_Name: "",
  Product_Description: "",
  Product_Qty: 0,
  Product_ModelId: 0,
  Active: true,
  Mode: "A"
};

const ProductForm = () => {
  const { addProduct, models, selectproduct ,setModels} = useApp();
  const [prod, setProd] = useState(emptyProduct);

useEffect(() => {
  if (selectproduct) {
    setProd({ ...emptyProduct, ...selectproduct });
  }
}, [selectproduct]);



useEffect(() => {
  CarModelApi.getAllMaster()
    .then(res => {
      setModels(res.data.productmasterlist ?? []);
    })
    .catch(console.error);
}, []); 



  const submit = () => {
    prod.Product_Id === 0 ? addProduct(prod) : addProduct(prod);
    setProd(emptyProduct);
  };

  return (
   <div className="product-form">
  <h3>Add / Edit Product</h3>

  <div className="form-group">
    <label>Name</label>
    <input
      type="text"
      placeholder="Enter product name"
      value={prod.Product_Name}
      onChange={(e) =>
        setProd({ ...prod, Product_Name: e.target.value })
      }
    />
  </div>

  <div className="form-group">
    <label>Description</label>
    <input
      type="text"
      placeholder="Enter description"
      value={prod.Product_Description}
      onChange={(e) =>
        setProd({ ...prod, Product_Description: e.target.value })
      }
    />
  </div>

  <div className="form-group">
    <label>Quantity</label>
    <input
      type="number"
      placeholder="Enter quantity"
      value={prod.Product_Qty}
      onChange={(e) =>
        setProd({ ...prod, Product_Qty: Number(e.target.value) })
      }
    />
  </div>

  <div className="form-group">
    <label>Model</label>
    <select
      value={prod.Product_ModelId}
      onChange={(e) =>
        setProd({
          ...prod,
          Product_ModelId: Number(e.target.value),
        })
      }
    >
      <option value={0}>Select Model</option>
      {models.map((d: any) => (
        <option key={d.Model_Id} value={d.Model_Id}>
          {d.Model_Name}
        </option>
      ))}
    </select>
  </div>

  <button className="btn-primary" onClick={submit}>
    Save
  </button>
</div>

  );
};

export default ProductForm;




