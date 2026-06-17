import React from "react";

const product = {
  name: "Laptop",
  price: 1200,
  availaibility: "in stock",
};

const ProductInfo = () => {
  return (
    <div>
      productInfo name: {product.name}
      price: {product.price}
      availaibility: {product.availaibility}
    </div>
  );
};

export default ProductInfo;
