import React, { useEffect, useState } from "react";
import "../../styles/Market.css";
import { Link } from "react-router-dom";
import productService from "../../services/ProductService";
import campaignService from "../../services/CampaignService";

export default function MarketingHome() {
  const [data, setData] = useState({ campaigns: [], products: [] });

  const callProductData = async () => {
    await productService
      .getAllProducts()
      .then((result) => {
        let productData = result.data;
        setData({
          ...data,
          products: Array.isArray(productData) ? productData.slice(0, 3) : [],
        });
      })
      .catch((err) => console.log(err));
  };

  const callCampaignData = async () => {
    await campaignService.getCampaigns().then((result) => {
      let campaignData = result.data;
      setData({
        ...data,
        campaigns: Array.isArray(campaignData) ? campaignData.slice(0, 3) : [],
      });
    });
  };
  useEffect(() => {
    callProductData();
  });

  useEffect(() => {
    callCampaignData();
  });

  return (
    <>
      <div className="grid">
        {/* Recent Campaigns */}
        <section className="card col-6">
          <div className="card-header">
            <div className="card-title">Recent Campaigns</div>
            <Link className="link" to="/marketdashboard/campaigns">
              View More
            </Link>
          </div>
          <ul className="muted" style={{ margin: 0, paddingLeft: 16 }}>
            {data.campaigns.map((c) => (
              <li key={c.campaignID} style={{ marginBottom: 6 }}>
                <strong>{c.campaignID}</strong> → {c.productid}{" "}
                <span className="muted">
                  ({c.startDate} → {c.endDate})
                </span>
              </li>
            ))}
            {!data.campaigns.length && <li className="muted">No campaigns</li>}
          </ul>
        </section>

        {/* Market Analysis highlights */}
        <section className="card col-6">
          <div className="card-header">
            <div className="card-title">Recent Market Analysis</div>
            <Link className="link" to="/marketdashboard/analysis">
              View More
            </Link>
          </div>
          <ul className="muted" style={{ margin: 0, paddingLeft: 16 }}>
            <li>Search CPC down 6% MoM</li>
            <li>Top category: Audio (+18% YoY)</li>
            <li>Email CTR up 12% QoQ</li>
          </ul>
        </section>

        {/* Recently Added Products */}
        <section className="card col-12">
          <div className="card-header">
            <div className="card-title">Recently Added Products</div>
            <Link className="link" to="/marketdashboard/products">
              View More
            </Link>
          </div>
          <div className="grid">
            {data.products.map((p) => (
              <div
                key={p.productid}
                className="card col-6"
                style={{ marginBottom: 0 }}
              >
                <div className="card-title">{p.name}</div>
                <div className="muted">{p.category}</div>
                <div>₹{Number(p.price).toLocaleString("en-IN")}</div>
              </div>
            ))}
            {!data.products.length && <div className="muted">No products</div>}
          </div>
        </section>
      </div>
    </>
  );
}
