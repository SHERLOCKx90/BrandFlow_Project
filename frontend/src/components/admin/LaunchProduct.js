import React, { useEffect, useState } from 'react';
import ProductService from '../../services/ProductService';

const LaunchProduct = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = () => {
    ProductService.getAllProducts().then(data => setProducts(data.data));
  };

  useEffect(() => {
    loadProducts();

  }, []);

  const toggleLaunch = async (product) => {
    const currentLStatus = product.l_status || product.L_Status || 0;
    const newLStatus = currentLStatus === 1 ? 0 : 1; // Toggle
    const actionName = newLStatus === 1 ? 'Launch' : 'Unlaunch';

    if (window.confirm(`Are you sure you want to ${actionName} "${product.Name || product.name}"?`)) {
        try {
            const updatedProduct = {
                ...product,
                l_status: newLStatus
            };
            
            await ProductService.updateProduct(product.id, updatedProduct);
            
            loadProducts();
            alert(`Product ${actionName}ed Successfully!`);
        } catch (error) {
            console.error("Launch update failed", error);
            alert("Failed to update launch status.");
        }
    }
  };

  return (
    <div>
      <h2>Launch Center</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map(p => {
             const name = p.Name || p.name || 'Unknown';
             const category = p.Category || p.category;
             const price = p.Price !== undefined ? p.Price : p.price;
             
             const pStatus = p.P_Status !== undefined ? p.P_Status : p.p_status;
             const isPActive = (pStatus === 1 || pStatus === 'ACTIVE');

             const lStatus = p.L_Status !== undefined ? p.L_Status : p.l_status;
             const isLaunched = (lStatus === 1 || lStatus === 'LAUNCHED');

             return (
              <div key={p.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', background: 'white' }}>
                <h3>{name}</h3>
                <p>{category} | {p.Brand || p.brand}</p>
                <p><strong>${Number(price).toFixed(2)}</strong></p>
                
                <div style={{marginBottom: '10px', fontSize: '0.9rem'}}>
                    Status: <span style={{color: isLaunched ? 'blue' : 'gray'}}>{isLaunched ? 'LIVE' : 'OFFLINE'}</span>
                </div>

                <button 
                  disabled={!isPActive}
                  onClick={() => toggleLaunch(p)}
                  style={{ 
                      width: '100%', 
                      padding: '10px', 
                      cursor: isPActive ? 'pointer' : 'not-allowed',
                      backgroundColor: !isPActive ? '#ccc' : (isLaunched ? '#ef4444' : '#22c55e'), // Red to unlaunch, Green to launch
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px'
                  }}
                >
                  {!isPActive ? 'Internal Inactive' : (isLaunched ? 'Unlaunch Product' : 'Launch Product')}
                </button>
              </div>
            );
        })}
      </div>
    </div>
  );
};

export default LaunchProduct;