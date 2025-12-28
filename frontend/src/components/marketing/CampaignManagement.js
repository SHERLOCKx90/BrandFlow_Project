
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "../../styles/Market.css";


// const API_BASE = "http://localhost:3001";

// export default function CampaignManagement() {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const load = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_BASE}/campaigns`);
//       setItems(Array.isArray(res.data) ? res.data : []);
//     } catch (e) {
//       console.error(e);
//       alert("Failed to load campaigns");
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => { load(); }, []);

//   const toggleStatus = async (c) => {
//     const next = c.c_status === 1 ? 2 : 1; // Live <-> Paused
//     try {
//       await axios.put(`${API_BASE}/campaigns/${c.id}`, {
//         ...c,
//         c_status: next,
//         updatedAt: new Date().toISOString(),
//       });
//       await load(); // refresh list
//     } catch (e) {
//       console.error(e);
//       alert("Failed to update campaign");
//     }
//   };

//   const statusChip = (n) => {
//     const v = Number(n);
//     const cls = v === 1 ? "live" : v === 2 ? "paused" : "draft";
//     const label = v === 1 ? "Live" : v === 2 ? "Paused" : "Draft";
//     return <span className={`chip ${cls}`}>{label}</span>;
//   };

//   return (
//     <>
//       <section className="card">
//         <div className="card-header">
//           <div className="card-title">Campaign Management</div>
//         </div>

//         {loading ? (
//           <div className="muted">Loading…</div>
//         ) : (
//           <table className="table" role="table">
//             <thead>
//               <tr>
//                 <th>Code</th>
//                 <th>Status</th>
//                 <th>Dates</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {items.map((c) => (
//                 <tr key={c.id}>
//                   <td><strong>{c.campaignID}</strong></td>
//                   <td>{statusChip(c.c_status)}</td>
//                   <td>
//                     <span className="muted">{c.startDate}</span> →{" "}
//                     <span className="muted">{c.endDate}</span>
//                   </td>
//                   <td>
//                     <button
//                       className={`btn ${c.c_status === 1 ? "warn" : "success"}`}
//                       onClick={() => toggleStatus(c)}
//                     >
//                       {c.c_status === 1 ? "Pause" : "Go Live"}
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//               {!items.length && (
//                 <tr>
//                   <td colSpan={4} className="muted">No campaigns found.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </section>
//     </>
//   );
// }



import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "../../styles/Market.css";

const API_BASE = "http://localhost:3001";

export default function CampaignManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/campaigns`);
      const data = res?.data;
      // Accept either an array or { campaigns: [...] }
      const list = Array.isArray(data) ? data : (data?.campaigns ?? []);
      setItems(list);
    } catch (e) {
      console.error(e);
      alert("Failed to load campaigns");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  // Only show Approved (4) and Running (1)
  const displayItems = useMemo(
    () => items.filter((c) => Number(c.c_status) === 4 || Number(c.c_status) === 1),
    [items]
  );

  // Launch (Approved -> Running) OR Pause (Running -> Paused)
  const applyStatus = async (c) => {
    const current = Number(c.c_status);
    const next =
      current === 4   ? 1 :     // Approved -> Running (Go Live)
      current === 1   ? 2 :     // Running  -> Paused  (Pause)
      current;                  // No other transitions here

    // If no change needed, skip
    if (next === current) return;

    try {
      // Keep PUT to mirror your existing approach; PATCH would also be fine
      await axios.put(`${API_BASE}/campaigns/${c.id}`, {
        ...c,
        c_status: next,
        updatedAt: new Date().toISOString(),
      });
      await load(); // refresh list after update
    } catch (e) {
      console.error(e);
      alert("Failed to update campaign");
    }
  };

  const statusChip = (n) => {
    const v = Number(n);
    // Use labels/classes aligned with your workflow
    const map = {
      1: { cls: "live",     label: "Running" },
      4: { cls: "approved", label: "Approved" },
    };
    const info = map[v] ?? { cls: "draft", label: "Draft" };
    return <span className={`chip ${info.cls}`}>{info.label}</span>;
  };

  const actionLabel = (c) => {
    const v = Number(c.c_status);
    if (v === 4) return "Go Live"; // Approved -> Running
    if (v === 1) return "End";   // Running  -> Paused
    return "—";
  };

  const actionClass = (c) => {
    const v = Number(c.c_status);
    // Keep your existing styles: "success" for Go Live, "warn" for Pause
    if (v === 4) return "success";
    if (v === 1) return "warn";
    return "ghost";
  };

  return (
    <>
      <section className="card">
        <div className="card-header">
          <div className="card-title">Campaign Management</div>
        </div>

        {loading ? (
          <div className="muted">Loading…</div>
        ) : (
          <table className="table" role="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Status</th>
                <th>Dates</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {displayItems.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.campaignID}</strong></td>
                  <td>{statusChip(c.c_status)}</td>
                  <td>
                    <span className="muted">{c.startDate}</span> →{" "}
                    <span className="muted">{c.endDate}</span>
                  </td>
                  <td>
                    <button
                      className={`btn ${actionClass(c)}`}
                      onClick={() => applyStatus(c)}
                    >
                      {actionLabel(c)}
                    </button>
                  </td>
                </tr>
              ))}

              {!displayItems.length && (
                <tr>
                  <td colSpan={4} className="muted">
                    No approved or running campaigns.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
