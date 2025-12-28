import React, { useEffect, useMemo, useState } from "react";
import "../../styles/Market.css";
import campaignService from "../../services/CampaignService";
import productService from "../../services/ProductService";

export default function ViewCampaigns() {
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null); // campaign being edited
  const [form, setForm] = useState({
    campaignID: "",
    productid: "",
    discountType: 1,
    startDate: "",
    endDate: "",
    c_status: 0,
  });
  const [campaigns, setCampaigns] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ---- Data ----
  const loadData = async () => {
    setLoading(true);
    try {
      // Products: handle arrays or { products: [...] }
      const prodRes = await productService.getAllProducts();
      const prodData = prodRes?.data;
      setProducts(Array.isArray(prodData) ? prodData : (prodData?.products ?? []));

      // Campaigns: handle arrays or { campaigns: [...] }
      const campRes = await campaignService.getCampaigns();
      const campData = campRes?.data;
      setCampaigns(Array.isArray(campData) ? campData : (campData?.campaigns ?? []));
    } catch (err) {
      console.error("Load failed:", err);
      alert("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const productName = (pid) =>
    products.find((p) => p.productid === pid)?.name ?? pid;

  // Status helpers (0=Draft,1=Running,2=Paused,3=Rejected,4=Approved)
  const statusInfo = (n) => {
    const v = Number(n);
    switch (v) {
      case 1: return { cls: "live",     label: "Running" };
      case 2: return { cls: "paused",   label: "Paused" };
      case 3: return { cls: "rejected", label: "Rejected" };   // red
      case 4: return { cls: "approved", label: "Approved" };   // blue
      default: return { cls: "draft",   label: "Draft" };
    }
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return campaigns.filter((c) => {
      const s = statusInfo(c.c_status).label.toLowerCase();
      return (
        (c.campaignID ?? "").toLowerCase().includes(q) ||
        s.includes(q) ||
        productName(c.productid).toLowerCase().includes(q)
      );
    });
  }, [query, campaigns, products]);

  // ---- Edit ----
  const startEdit = (c) => {
    setEditing(c);
    setForm({
      campaignID: c.campaignID ?? "",
      productid: c.productid ?? "",
      discountType: Number(c.discountType ?? 1),
      startDate: c.startDate ?? "",
      endDate: c.endDate ?? "",
      c_status: Number(c.c_status ?? 0),
    });
  };

  const closeEdit = () => {
    setEditing(null);
    setSaving(false);
  };

  const save = async () => {
    if (!editing?.id) return;
    setSaving(true);
    try {
      // If a REJECTED campaign is edited, force status back to DRAFT (0)
      const nextStatus =
        Number(editing.c_status) === 3 ? 0 : Number(form.c_status);

      const payload = {
        ...editing,
        ...form,
        discountType: Number(form.discountType),
        c_status: nextStatus,
        updatedAt: new Date().toISOString(),
      };
      await campaignService.patchCampaignById(editing.id, payload);
      closeEdit();
      await loadData();
    } catch (err) {
      console.error("Save failed:", err?.response?.status, err?.response?.data ?? err?.message);
      alert("Failed to save changes");
      setSaving(false);
    }
  };

  // ---- Render ----
  return (
    <>
      <section className="card">
        <div className="card-header">
          <div className="card-title">Campaigns List</div>
          <input
            className="input"
            placeholder="Search by code, status or product…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: 320 }}
            aria-label="Search campaigns"
          />
          <h4 className="index-manual">Discount Index: 1-50%OFF, 2-70%OFF, 3-80%OFF</h4>
        </div>

        {loading ? (
          <div className="muted">Loading…</div>
        ) : (
          <table className="table" role="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Product</th>
                <th>Discount Type</th>
                <th>Status</th>
                <th>Dates</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const s = statusInfo(c.c_status);
                const isEditable = Number(c.c_status) === 0 || Number(c.c_status) === 3; // only Draft or Rejected
                return (
                  <tr key={c.id}>
                    <td><strong>{c.campaignID}</strong></td>
                    <td>{productName(c.productid)}</td>
                    <td>{c.discountType}</td>
                    <td><span className={`chip ${s.cls}`}>{s.label}</span></td>
                    <td>
                      <span className="muted">{c.startDate}</span> →{" "}
                      <span className="muted">{c.endDate}</span>
                    </td>
                    <td>
                      {isEditable ? (
                        <button className="btn" onClick={() => startEdit(c)}>
                          Edit
                        </button>
                      ) : (
                        <span className="muted">No actions</span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {!filtered.length && (
                <tr>
                  <td colSpan={6} className="muted">No campaigns found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </section>

      {editing && (
        <div
          className="modal-overlay"
          onClick={closeEdit}
          aria-modal="true"
          role="dialog"
        >
          <div className="modal" onClick={(e) => e.stopPropagation()} role="document">
            <div className="modal-header">
              <div className="card-title">
                Edit Campaign: {editing.campaignID}
              </div>
              <button className="btn ghost" onClick={closeEdit} aria-label="Close">✕</button>
            </div>

            <div className="modal-body">
              <div className="grid">
                <div className="form-field col-6">
                  <label className="muted">Code</label>
                  <input
                    className="input"
                    value={form.campaignID}
                    onChange={(e) =>
                      setForm({ ...form, campaignID: e.target.value })
                    }
                  />
                </div>

                <div className="form-field col-6">
                  <label className="muted">Status</label>
                  {/* Sales can set 0/1/2 in the UI; if editing a 3 (Rejected),
                      we still force it to 0 on save as per your rule */}
                  <select
                    className="select"
                    value={form.c_status}
                    onChange={(e) =>
                      setForm({ ...form, c_status: Number(e.target.value) })
                    }
                  >
                    <option value={0}>Draft</option>
                    <option value={1}>Running</option>
                    <option value={2}>Paused</option>
                  </select>
                </div>

                <div className="form-field col-6">
                  <label className="muted">Product</label>
                  <select
                    className="select"
                    value={form.productid}
                    onChange={(e) =>
                      setForm({ ...form, productid: e.target.value })
                    }
                  >
                    {products.map((p) => (
                      <option key={p.productid} value={p.productid}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field col-6">
                  <label className="muted">Discount Type</label>
                  <input
                    className="input"
                    type="number"
                    value={form.discountType}
                    onChange={(e) =>
                      setForm({ ...form, discountType: Number(e.target.value) })
                    }
                  />
                </div>

                <div className="form-field col-6">
                  <label className="muted">Start Date</label>
                  <input
                    className="input"
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                      setForm({ ...form, startDate: e.target.value })
                    }
                  />
                </div>

                <div className="form-field col-6">
                  <label className="muted">End Date</label>
                  <input
                    className="input"
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="actions">
                <button className="btn" onClick={closeEdit} disabled={saving}>
                  Cancel
                </button>
                <button className="btn primary" onClick={save} disabled={saving}>
                  {saving ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
