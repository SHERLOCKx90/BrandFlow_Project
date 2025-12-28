import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/Market.css";
import { File, FolderDown } from "lucide-react";

const API_BASE = "http://localhost:3001";

function download(name, data, type = "json") {
  const blob =
    type === "json"
      ? new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
      : new Blob([data], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
function statusLabel(n) {
  const v = Number(n);
  return v === 1 ? "Live" : v === 2 ? "Paused" : "Draft";
}

export default function Reports() {
  const [campaigns, setCampaigns] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [cRes, pRes] = await Promise.all([
          axios.get(`${API_BASE}/campaigns`),
          axios.get(`${API_BASE}/products`),
        ]);
        setCampaigns(Array.isArray(cRes.data) ? cRes.data : []);
        setProducts(Array.isArray(pRes.data) ? pRes.data : []);
      } catch (err) {
        console.error(err);
        alert("Failed to load report data.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const campaignsCsv = () => {
    const header =
      "id,campaignID,productid,discountType,startDate,endDate,c_status\n";
    const rows = campaigns
      .map(
        (c) =>
          `${c.id},${c.campaignID ?? ""},${c.productid ?? ""},${
            c.discountType ?? ""
          },${c.startDate ?? ""},${c.endDate ?? ""},${statusLabel(c.c_status)}`
      )
      .join("\n");
    return header + rows;
  };

  const productsCsv = () => {
    // Minimal schema based on json-server seed (id, productid, name)
    const header = "id,productid,name\n";
    const rows = products
      .map((p) => `${p.id ?? ""},${p.productid ?? ""},${p.name ?? ""}`)
      .join("\n");
    return header + rows;
  };

  return (
    <>
      <section>
        <div>
          <h4 className="report-write">
            Easily access and download detailed reports for your marketing data.
          </h4>
          <p className="report-write">
            Campaign Reports: Includes all active and past campaigns with key
            details.
          </p>
          <p className="report-write">
            Product Reports: Covers product performance, stock levels, and
            reorder insights.
          </p>
          <p className="report-write">
            Download Options: Export data in JSON or CSV formats for analysis or
            sharing.
          </p>
          <p className="report-write">
            Quick Stats: Total Campaigns: {campaigns.length} Total Products:{" "}
            {products.length}
          </p>
          <p className="report-write">
            Download All Reports: Get a combined package of
            all reports in one click for convenience.
          </p>
        </div>
      </section>
      <section className="card">
        <div className="card-header">
          <div className="card-title">Campaign Reports</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              className="btn"
              onClick={() => download("campaigns.json", campaigns)}
            >
              Download JSON
            </button>
            <button
              className="btn"
              onClick={() => download("campaigns.csv", campaignsCsv(), "csv")}
            >
              Download CSV
            </button>
          </div>
        </div>
        {loading ? (
          <div className="muted">Loading…</div>
        ) : (
          <div>Total campaigns: {campaigns.length}</div>
        )}
      </section>

      <section className="card">
        <div className="card-header">
          <div className="card-title">Product Reports</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              className="btn"
              onClick={() => download("products.json", products)}
            >
              Download JSON
            </button>
            <button
              className="btn"
              onClick={() => download("products.csv", productsCsv(), "csv")}
            >
              Download CSV
            </button>
          </div>
        </div>
        {loading ? (
          <div className="muted">Loading…</div>
        ) : (
          <div>Total products: {products.length}</div>
        )}
      </section>
      <section>
        <div>
          <h4 className="muted">
            <button
              className="btn"
              onClick={() => {
                download("campaigns.json", campaigns);
                download("campaigns.csv", campaignsCsv(), "csv");
                download("products.json", products);
                download("products.csv", productsCsv(), "csv");
              }}
            >
              <FolderDown size={18} />
              Download All Reports
            </button>
          </h4>
        </div>
      </section>
    </>
  );
}
