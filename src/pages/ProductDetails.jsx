import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const params = useParams();
  const navigate = useNavigate();
  return (
    <div>
      <h1>Products Details</h1>
      <p>{params.productID}</p>
      <p>
        <Link onClick={() => navigate(-1)}>Back</Link>
      </p>
    </div>
  );
}

export default ProductDetails;
