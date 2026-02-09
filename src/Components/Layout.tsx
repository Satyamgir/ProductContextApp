


import ProductForm from "./ProductForm";
import ProductList from "./ProductList";

const Layout = () => {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div style={{ width: "40%" }}>
        <ProductForm />
      </div>
      <div style={{ width: "60%" }}>
        <ProductList />
      </div>
    </div>
  );
};

export default Layout;
