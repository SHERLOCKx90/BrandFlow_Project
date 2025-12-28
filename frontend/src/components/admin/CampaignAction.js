// import React, { useEffect, useState, useMemo } from "react";
// import campaignService from "../../services/CampaignService";
// import productService from "../../services/ProductService";
// import "../../styles/AdminDashboard.css";

// const STATUS = {
//   0: { label: "DRAFT / PENDING", color: "badge-pending" },
//   1: { label: "RUNNING",         color: "badge-running" },
//   2: { label: "PAUSED",          color: "badge-paused" },
//   3: { label: "REJECTED",        color: "badge-rejected" }, // per requirement
//   4: { label: "APPROVED",        color: "badge-approved" }, // per requirement
// };

// const CampaignAction = () => {
//   const [campaigns, setCampaigns] = useState([]);
//   const [products, setProducts] = useState([]);

//   const fetchData = () => {
//     // Load products (handles array or { products: [...] })
//     productService
//       .getAllProducts()
//       .then((result) => {
//         const data = result?.data;
//         const productData = Array.isArray(data) ? data : (data?.products ?? []);
//         setProducts(productData);
//       })
//       .catch((err) => console.error("Products load failed:", err));

//     // Load campaigns (handles array or { campaigns: [...] })
//     campaignService
//       .getCampaigns()
//       .then((camp) => {
//         const data = camp?.data;
//         const campaignData = Array.isArray(data) ? data : (data?.campaigns ?? []);
//         setCampaigns(campaignData);
//       })
//       .catch((err) => console.error("Campaigns load failed:", err));
//   };

//   useEffect(() => { fetchData(); }, []);

//   // Show ONLY drafted campaigns
//   const draftedCampaigns = useMemo(
//     () => campaigns.filter((c) => Number(c.c_status) === 0),
//     [campaigns]
//   );

//   const handleStatusChange = async (id, campaign, newStatus) => {
//     const actionLabel = newStatus === 4 ? "Approve" : "Reject"; // 4=APPROVED, 3=REJECTED
//     if (window.confirm(`Are you sure you want to ${actionLabel} this campaign?`)) {
//       try {
//         const payload = {
//           ...campaign,
//           c_status: newStatus,
//           updatedAt: new Date().toISOString(),
//         };
//         await campaignService.patchCampaignById(id, payload);
//         fetchData();
//       } catch (err) {
//         console.error("Campaign update failed:", err);
//         alert("Update failed!");
//       }
//     }
//   };

//   const getProductName = (pid) => {
//     const prod = products.find((p) => p.productid === pid);
//     return prod?.name || pid || "Unknown product";
//   };

//   const getStatusBadge = (status) => STATUS[status] ?? { label: "UNKNOWN", color: "badge-unknown" };

//   return (
//     <div className="campaign-container">
//       <h2>Campaign Approval Center</h2>
//       <p className="campaign-action-subtitle">Review draft campaigns submitted by the sales team.</p>

//       <table className="campaign-table">
//         <thead>
//           <tr>
//             <th>Campaign ID</th>
//             <th>Product</th>
//             <th>Dates</th>
//             <th>Discount Type</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {draftedCampaigns.length === 0 && (
//             <tr>
//               <td colSpan={6} className="status-text">No drafted campaigns.</td>
//             </tr>
//           )}

//           {draftedCampaigns.map((c) => {
//             const statusInfo = getStatusBadge(Number(c.c_status));
//             return (
//               <tr key={c.id}>
//                 <td>{c.campaignID}</td>
//                 <td className="product-cell">
//                   {getProductName(c.productid)}
//                   <br />
//                   <span className="product-id">({c.productid})</span>
//                 </td>
//                 <td>
//                   {c.startDate} to {c.endDate}
//                 </td>
//                 <td>Type {c.discountType}</td>
//                 <td>
//                   <span className={`status-badge ${statusInfo.color}`}>{statusInfo.label}</span>
//                 </td>
//                 <td>
//                   {/* Only DRAFTs are shown, so always enable Approve/Reject */}
//                   <div className="action-buttons">
//                     <button
//                       onClick={() => handleStatusChange(c.id, c, 4)} // APPROVE -> 4
//                       className="btn-approve"
//                     >
//                       Approve
//                     </button>
//                     <button
//                       onClick={() => handleStatusChange(c.id, c, 3)} // REJECT -> 3
//                       className="btn-reject"
//                     >
//                       Reject
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default CampaignAction;




import React, { useEffect, useMemo, useState } from "react";
import campaignService from "../../services/CampaignService";
import productService from "../../services/ProductService";
import "../../styles/AdminDashboard.css";

const STATUS = {
  0: { label: "DRAFT / PENDING", color: "badge-pending" },
  1: { label: "RUNNING",         color: "badge-running" },
  2: { label: "PAUSED",          color: "badge-paused" },
  3: { label: "REJECTED",        color: "badge-rejected" }, // per workflow
  4: { label: "APPROVED",        color: "badge-approved" }, // per workflow
};

const CampaignAction = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [products, setProducts] = useState([]);

  const fetchData = () => {
    productService
      .getAllProducts()
      .then((result) => {
        const data = result?.data;
        const productData = Array.isArray(data) ? data : (data?.products ?? []);
        setProducts(productData);
      })
      .catch((err) => console.error("Products load failed:", err));

    campaignService
      .getCampaigns()
      .then((camp) => {
        const data = camp?.data;
        const campaignData = Array.isArray(data) ? data : (data?.campaigns ?? []);
        setCampaigns(campaignData);
      })
      .catch((err) => console.error("Campaigns load failed:", err));
  };

  useEffect(() => { fetchData(); }, []);

  // Show ONLY drafted campaigns
  const draftedCampaigns = useMemo(
    () => campaigns.filter((c) => Number(c.c_status) === 0),
    [campaigns]
  );

  const handleStatusChange = async (id, campaign, newStatus) => {
    // Approve -> 4, Reject -> 3
    const actionLabel = newStatus === 4 ? "Approve" : "Reject";
    if (window.confirm(`Are you sure you want to ${actionLabel} this campaign?`)) {
      try {
        const payload = {
          ...campaign,
          c_status: newStatus,
          updatedAt: new Date().toISOString(),
        };
        await campaignService.patchCampaignById(id, payload);
        fetchData();
      } catch (err) {
        console.error("Campaign update failed:", err);
        alert("Update failed!");
      }
    }
  };

  const getProductName = (pid) => {
    const prod = products.find((p) => p.productid === pid);
    return prod?.name || pid || "Unknown product";
  };

  const badge = (status) => STATUS[Number(status)] ?? { label: "UNKNOWN", color: "badge-unknown" };

  return (
    <div className="campaign-container">
      <h2>Campaign Approval Center</h2>
      <p className="campaign-action-subtitle">Review draft campaigns submitted by the sales team.</p>

      <table className="campaign-table">
        <thead>
          <tr>
            <th>Campaign ID</th>
            <th>Product</th>
            <th>Dates</th>
            <th>Discount Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {draftedCampaigns.length === 0 && (
            <tr>
              <td colSpan={6} className="status-text">No drafted campaigns.</td>
            </tr>
          )}

          {draftedCampaigns.map((c) => {
            const s = badge(c.c_status);
            return (
              <tr key={c.id}>
                <td>{c.campaignID}</td>
                <td className="product-cell">
                  {getProductName(c.productid)}
                  <br />
                  <span className="product-id">({c.productid})</span>
                </td>
                <td>{c.startDate} to {c.endDate}</td>
                <td>Type {c.discountType}</td>
                <td>
                  <span className={`status-badge ${s.color}`}>{s.label}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => handleStatusChange(c.id, c, 4)} // APPROVE -> 4
                      className="btn-approve"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusChange(c.id, c, 3)} // REJECT -> 3
                      className="btn-reject"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CampaignAction;
