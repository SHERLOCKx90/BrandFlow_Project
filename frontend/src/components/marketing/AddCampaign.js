import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/Market.css";
import productService from "../../services/ProductService";
import campaignService from "../../services/CampaignService";


export default function AddCampaign() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    campaignID: "",
    productid: "",
    discountType: 1, // 1: 50%OFF, 2: 70%OFF, 3:80%OFF
    startDate: "",
    endDate: "",
    c_status: 0, // 0: Draft, 1: Live, 2: Paused 3. Approved 4. Rejected
  });

  const callProductData = async () => {
    try {
      console.log("hiiiiii");
      await productService
        .getAllProducts()
        .then((result) => {
          let productData = result.data;
          setProducts(Array.isArray(productData) ? productData : []);
          setForm({
            ...form,
            productid: productData[0]?.productid ?? "",
          });
        })
        .catch((err) => {
          console.error("Faile to load products", err);
          alert("Failed to load products. Is json-sever running on port 3001?");
          console.log(err);
        });
    } catch (error) {
      console.error("Failed to load products. Err:", error);
      alert("failed to load products.");
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    callProductData();
  }, []);

  const validate = () => {
    const errors = [];
    if (!form.productid?.trim()) errors.push("Product is required");
    if (!form.startDate) errors.push("Start date is required");
    if (!form.endDate) errors.push("End date is required");
    if (form.startDate && form.endDate) {
      const s = new Date(form.startDate);
      const e = new Date(form.endDate);
      if (s > e) errors.push("Start date cannot be after end date");
    }
    const dt = Number(form.discountType);
    if (!Number.isFinite(dt) || dt <= 0)
      errors.push("Discount type must be a positive number");
    const cs = Number(form.c_status);
    if (!Number.isFinite(cs) || cs < 0 || cs > 2)
      errors.push("Invalid status (0/1/2)");
    return errors;
  };

  
  const generateCampaignID = async () => {
    try {
      const res = await campaignService.getCampaigns();
      const campaigns = Array.isArray(res?.data) ? res.data : [];

      const nums = campaigns
        .map((c) => {
          const id =
            typeof c.campaignID === "string" ? c.campaignID.trim() : "";
          const m = id.match(/^CMP-(\d+)$/); 
          return m ? parseInt(m[1], 10) : 0;
        })
        .filter((n) => Number.isFinite(n) && n > 0);

      const next = nums.length ? Math.max(...nums) + 1 : 1;
      const padded = String(next).padStart(4, "0"); 
      return `CMP-${padded}`;
    } catch (err) {
      console.error("Failed to load campaigns for ID generation:", err);
      return "CMP-0001";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }
    setSaving(true);
    try {
      const now = new Date().toISOString();
      const campaignID =
        form.campaignID?.trim() || (await generateCampaignID());
      const payload = {
        campaignID,
        productid: form.productid.trim(),
        discountType: Number(form.discountType),
        startDate: form.startDate,
        endDate: form.endDate,
        c_status: Number(form.c_status),
        createdAt: now,
        updatedAt: now,
      };
      await campaignService.postCampaign(payload);
      alert(`Campaign ${campaignID} saved!`);
      // Reset form to defaults
      setForm({
        campaignID: "",
        productid: products[0]?.productid ?? "",
        discountType: 1,
        startDate: "",
        endDate: "",
        c_status: 0,
      });
    } catch (err) {
      console.error(err);
      alert("Error saving campaign. Check console for details.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <section className="card">
        <div className="card-header">
          <div className="card-title">Add Campaign</div>
          <button className="btn primary" type="submit" disabled={saving}>
            {saving ? "Saving…" : "Create"}
          </button>
        </div>

        <div className="grid">
          <div className="col-6">
            <label className="muted">Code</label>
            <input
              className="input"
              value={form.campaignID}
              onChange={(e) => setForm({ ...form, campaignID: e.target.value })}
              placeholder="Leave empty to auto-generate (e.g., C001)"
              aria-label="Campaign code"
            />
          </div>

          <div className="col-6">
            <label className="muted">Product</label>
            <select
              className="select"
              value={form.productid}
              onChange={(e) => setForm({ ...form, productid: e.target.value })}
              disabled={loadingProducts || products.length === 0}
              aria-label="Product"
            >
              {products.map((p) => (
                <option key={p.productid} value={p.productid}>
                  {p.name} ({p.productid})
                </option>
              ))}
            </select>
          </div>

          <div className="col-6">
            <label className="muted">Discount Type</label>
            <input
              className="input"
              type="number"
              min={1}
              value={form.discountType}
              onChange={(e) =>
                setForm({ ...form, discountType: Number(e.target.value) })
              }
              aria-label="Discount type"
            />
          </div>

          <div className="col-6" />

          <div className="col-6">
            <label className="muted">Start</label>
            <input
              className="input"
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              aria-label="Start date"
            />
          </div>

          <div className="col-6">
            <label className="muted">End</label>
            <input
              className="input"
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              aria-label="End date"
            />
          </div>

          <div className="col-6">
            <label className="muted">Status</label>
            <select
              className="select"
              value={form.c_status}
              onChange={(e) =>
                setForm({ ...form, c_status: Number(e.target.value) })
              }
              aria-label="Status"
            >
              <option value={0}>Draft</option>
              {/* <option value={1}>Live</option>
              <option value={2}>Paused</option> */}
            </select>
          </div>
        </div>
      </section>
    </form>
  );
}
