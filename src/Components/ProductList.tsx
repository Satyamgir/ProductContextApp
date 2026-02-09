import { useEffect } from "react";
import { useApp } from "../Context/useApp";
import { ProductApi } from "../Service/Product";
import type { ProductRow } from "../Context/AddType";
import "./ProductForm.css"

const ProductList = () => {
  const {
    products,
    deleteProduct,
    setSelectedProduct,
    setProducts,
  } = useApp();

  useEffect(() => {
    ProductApi.getAll()
      .then(res => {
        const list = res.data.dataList ?? [];
        setProducts(list); 
      })
      .catch(err => console.error("Error loading products", err));
  }, []);

  return (
   <div className="product-list">
  <h3>Product List</h3>

  {products.length === 0 && (
    <p className="empty-text">No products available</p>
  )}

  <ul>
    {products.map((product: ProductRow, index: number) => (
      <li
        className="product-item"
        key={product.Product_Id || `new-${index}`}
      >
        <div className="product-info">
          <strong>{product.Product_Name}</strong>
          <span>{product.Product_Description}</span>
          <span>Qty: {product.Product_Qty}</span>
          <span>Model ID: {product.Product_ModelId}</span>
        </div>

        <div className="product-actions">
          <button
            className="btn btn-edit"
            onClick={() => setSelectedProduct(product)}
          >
            Edit
          </button>

          <button
            className="btn btn-delete"
            onClick={() => deleteProduct(product)}
          >
            Delete
          </button>
        </div>
      </li>
    ))}
  </ul>
</div>

  );
};

export default ProductList;
