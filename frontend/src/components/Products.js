
import React, { useEffect, useMemo, useState } from "react";
import "../styles/Market.css";
import productService from "../services/ProductService";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState({});

  const callProductData = ()=>{productService.getAllProducts().then((result)=>{
    let productData = result.data;
    setProducts(productData? productData : []);
  }).catch((err)=>console.log(err));}

  useEffect(()=>{
    callProductData();
  },[])

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        (p.name ?? "").toLowerCase().includes(q) ||
        (p.category ?? "").toLowerCase().includes(q) ||
        (p.productid ?? "").toLowerCase().includes(q)
    );
  }, [products, query]);

  const toggle = (pid) =>
    setSelected((prev) => ({ ...prev, [pid]: !prev[pid] }));

  const selectedCount = Object.values(selected).filter(Boolean).length;

  return (
    <>
      <section className="card">
        <div className="card-header">
          <div className="card-title">Products</div>
          <div className="muted">Selected: {selectedCount}</div>
        </div>
        <input
          className="input"
          placeholder="Search by name, category or product id…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
          style={{ maxWidth: 360 }}
        />
      </section>

      <section className="card">
        <table className="table" role="table">
          <thead>
            <tr>
              <th>Select</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.productid}>
                <td>
                  <input
                    type="checkbox"
                    aria-label={`Select ${p.name}`}
                    checked={!!selected[p.productid]}
                    onChange={() => toggle(p.productid)}
                  />
                </td>
                <td>
                  <strong>{p.name}</strong>{" "}
                  <span className="muted">{p.productid}</span>
                </td>
                <td>{p.category}</td>
                <td>₹{Number(p.price).toLocaleString("en-IN")}</td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan={4} className="muted">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </>
  );
}

