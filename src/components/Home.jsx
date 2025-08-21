import React, { useEffect, useState } from "react";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
        {products.map((product) => (

          <div key={product.id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px" }}>

            <img src={product.image} alt={product.title} style={{ width: "100px", height: "100px", objectFit: "contain" }} />
            <h3>{product.title}</h3>

            <p><b>Price:</b> ${product.price}</p>
            <p><b>Rating:</b> {product.rating?.rate} ⭐</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;