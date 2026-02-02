import React from "react";
import { Link, Outlet, useMatch } from "react-router-dom";

function Products() {
  const isProductPage = useMatch("/products");
  return (
    <div>
      {isProductPage && (
        <div>
          <h1>Products Page</h1>
          <ul>
            <li>
              <Link to={"product-1"}>Product 1 </Link>
            </li>
            <li>
              <Link to={"product-2"}>Product 2 </Link>
            </li>
            <li>
              <Link to={"product-3"}>Product 3 </Link>
            </li>
          </ul>
        </div>
      )}
      <Outlet />
    </div>
  );
}

export default Products;
