import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductService from '../../services/ProductService';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const data = await ProductService.getAllProducts();
      setProducts(data.data.reverse()); 
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // --- UPDATED FUNCTION: Handles both Activate and Deactivate ---
  const toggleProductStatus = async (id, product, currentStatus) => {
    const productName = product.Name || product.name || 'Product';
    const isActive = currentStatus === 'ACTIVE';
    
    // Determine action name based on current status
    const actionName = isActive ? 'Deactivate' : 'Activate';

    if (window.confirm(`Are you sure you want to ${actionName} ${productName}?`)) {
      try {
        if (isActive) {
            // Case 1: Currently Active -> Deactivate
            // We use the existing softDelete helper you have in ProductService
            await ProductService.softDeleteProduct(id, product);
        } else {
            // Case 2: Currently Inactive -> Activate
            // We manually construct the payload to set it to Active
            const updatedProduct = {
                ...product,
                P_Status: 'ACTIVE',
                p_status: 1, // Ensure number format is updated too
                UpdatedAt: new Date().toISOString()
            };
            await ProductService.updateProduct(id, updatedProduct);
        }
        // Refresh the table
        fetchData();
      } catch (err) {
        console.error(err);
        alert(`${actionName} failed`);
      }
    }
  };

  const getVal = (obj, keyUpper, keyLower) => obj[keyUpper] || obj[keyLower] || '';
  
  const formatPrice = (p) => {
    const val = p.Price !== undefined ? p.Price : p.price;
    const num = Number(val);
    return isNaN(num) ? '0.00' : num.toFixed(2);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Product Inventory</h2>
        <button onClick={() => navigate('/admindashboard/post-product')}>+ Add Product</button>
      </div>
      <table border="1" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ backgroundColor: '#0f172a', color: 'white' }}>
          <tr>
            <th style={{ padding: '10px' }}>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>P_Status</th>
            <th>L_Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
             const pId = getVal(p, 'ProductID', 'productid');
             const name = getVal(p, 'Name', 'name');
             const category = getVal(p, 'Category', 'category');
             const pStatus = p.P_Status !== undefined ? p.P_Status : p.p_status;
             const lStatus = p.L_Status !== undefined ? p.L_Status : p.l_status;
             const dbId = p.id; 

             // Determine current status
             const displayPStatus = (pStatus === 1 || pStatus === 'ACTIVE') ? 'ACTIVE' : 'INACTIVE';
             
             const isLaunched = (lStatus === 1 || lStatus === 'LAUNCHED');
             const displayLStatus = isLaunched ? 'LAUNCHED' : 'PENDING';

             return (
              <tr key={dbId}>
                <td style={{ padding: '10px' }}>{pId}</td>
                <td>{name}</td>
                <td>{category}</td>
                <td>${formatPrice(p)}</td>
                
                <td style={{ color: displayPStatus === 'ACTIVE' ? 'green' : 'red', fontWeight: 'bold' }}>
                  {displayPStatus}
                </td>

                <td style={{ color: isLaunched ? 'blue' : 'gray', fontWeight: 'bold' }}>
                  {displayLStatus}
                </td>

                <td>
                  <button onClick={() => navigate(`/admindashboard/edit-product/${dbId}`)}>Edit</button>
                  
                  {/* --- UPDATED BUTTON --- */}
                  <button 
                    onClick={() => toggleProductStatus(dbId, p, displayPStatus)} 
                    style={{ 
                        marginLeft: '8px', 
                        // Dynamic Color: Red if Active (to deactivate), Green if Inactive (to activate)
                        color: displayPStatus === 'ACTIVE' ? 'red' : 'green',
                        cursor: 'pointer'
                    }}
                  >
                    {/* Dynamic Text */}
                    {displayPStatus === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;