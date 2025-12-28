// import React, { useEffect } from 'react';
// import { useFormik } from 'formik';
// import { useNavigate, useParams } from 'react-router-dom';
// import ProductService from '../../services/ProductService';
// import productService from '../../services/ProductService';

// // Robust helper to compute the next productid in P### format.
// const getNextProductId = (list) => {
//   if (!Array.isArray(list) || list.length === 0) return 'P001';

//   const max = list.reduce((acc, item) => {
//     // Support both productid and ProductID shapes
//     const raw = (typeof item?.productid === 'string' ? item.productid : item?.ProductID) || '';
//     const m = raw.trim().match(/^P(\d+)$/); // Only accept exact P<digits>
//     const n = m ? parseInt(m[1], 10) : 0;
//     return n > acc ? n : acc;
//   }, 0);

//   return `P${String(max + 1).padStart(3, '0')}`;
// };

// const PostProduct = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const formik = useFormik({
//     initialValues: {
//       name: '',
//       description: '',
//       brand: '',
//       category: '',
//       subCategory: '',  // maps to 'sub-category' in JSON
//       price: '',
//       stockInHand: '',
//       reorderLevel: '',
//       status: 'INACTIVE',       // UI → p_status (0/1)
//       listing: 'NOT_LAUNCHED',  // UI → l_status (0/1); will be forced to 0 on create
//     },
//     enableReinitialize: true,

//     validate: (values) => {
//       const errors = {};
//       if (!values.name?.trim()) errors.name = 'Product Name is required';
//       if (!values.description?.trim()) errors.description = 'Description is required';
//       if (!values.brand?.trim()) errors.brand = 'Brand is required';
//       if (!values.category?.trim()) errors.category = 'Category is required';
//       if (!values.subCategory?.trim()) errors.subCategory = 'Sub-Category is required';

//       const p = Number(values.price);
//       if (values.price === '' || Number.isNaN(p)) {
//         errors.price = 'Price is required';
//       } else if (p <= 0) {
//         errors.price = 'Price must be a positive number';
//       }

//       const sih = values.stockInHand === '' ? null : Number(values.stockInHand);
//       if (sih !== null && (Number.isNaN(sih) || sih < 0)) {
//         errors.stockInHand = 'Stock in hand must be zero or a positive number';
//       }

//       const rl = values.reorderLevel === '' ? null : Number(values.reorderLevel);
//       if (rl !== null && (Number.isNaN(rl) || rl < 0)) {
//         errors.reorderLevel = 'Reorder level must be zero or a positive number';
//       }

//       return errors;
//     },

//     onSubmit: async (values) => {
//       try {
//         const now = new Date().toISOString();

//         // UI → numeric flags
//         const p_status = values.status === 'ACTIVE' ? 1 : 0;
//         let l_status = values.listing === 'LAUNCHED' ? 1 : 0;

//         // Common payload (JSON keys exact)
//         const basePayload = {
//           name: values.name.trim(),
//           description: values.description.trim(),
//           brand: values.brand.trim(),
//           category: values.category.trim(),
//           'sub-category': values.subCategory.trim(),
//           price: Number(values.price),
//           stockInHand: values.stockInHand === '' ? 0 : Number(values.stockInHand),
//           reorderLevel: values.reorderLevel === '' ? 0 : Number(values.reorderLevel),
//           p_status,
//           updatedAt: now,
//         };

//         if (id) {
//           // ----- UPDATE -----
//           const payload = { ...basePayload, l_status }; // use user-selected listing on edit
//           await ProductService.updateProduct(id, payload);
//           alert('Product Updated!');
//         } else {
//           // ----- CREATE -----
//           // Force default l_status=0 (Not launched) for new products
//           l_status = 0;

//           // Try both service shapes to get the products list
//           let productsRaw = null;
//           try {
//             productsRaw = await productService.getAllProducts(); // returns array in some implementations
//           } catch {
//             // fallback
//           }
//           if (!Array.isArray(productsRaw)) {
//             try {
//               const res = await productService.getAllProducts(); // axios response
//               productsRaw = res?.data;
//             } catch {
//               productsRaw = [];
//             }
//           }
//           const productsList = Array.isArray(productsRaw) ? productsRaw : [];

//           // Compute next productid
//           const productid = getNextProductId(productsList);

//           const payload = {
//             ...basePayload,
//             l_status,      // 0 by default on create
//             productid,
//             createdAt: now,
//           };

//           await productService.postProducts(payload);
//           alert('Product Registered!');
//         }

//         navigate('/admindashboard/inventory');
//       } catch (err) {
//         console.error('Product save error:', err);
//         alert('Failed to save product. Check console for details.');
//       }
//     },
//   });

//   // Load existing product and map numeric flags → UI strings
//   useEffect(() => {
//     const load = async () => {
//       if (!id) return;
//       try {
//         const data = await ProductService.getProductById(id);
//         formik.setValues({
//           name: data?.name ?? '',
//           description: data?.description ?? '',
//           brand: data?.brand ?? '',
//           category: data?.category ?? '',
//           subCategory:
//             data?.['sub-category'] ??
//             data?.subCategory ??
//             data?.SubCategory ??
//             '',
//           price: data?.price ?? '',
//           stockInHand:
//             typeof data?.stockInHand === 'number' ? String(data.stockInHand) : '',
//           reorderLevel:
//             typeof data?.reorderLevel === 'number' ? String(data.reorderLevel) : '',
//           status: data?.p_status === 1 ? 'ACTIVE' : 'INACTIVE',
//           listing: data?.l_status === 1 ? 'LAUNCHED' : 'NOT_LAUNCHED',
//         });
//       } catch (err) {
//         console.error('Load product error:', err);
//         alert('Failed to load product.');
//       }
//     };
//     load();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [id]);

//   // ---------- UI ----------
//   const errorStyle = { color: 'red', fontSize: '0.85rem', marginTop: '4px' };
//   const inputStyle = (hasError) => ({
//     width: '100%',
//     padding: '8px',
//     border: hasError ? '1px solid red' : '1px solid #ccc',
//     borderRadius: '4px',
//   });

//   return (
//     <div className="container" style={{ maxWidth: '640px', margin: '0 auto', padding: '20px' }}>
//       <h2>{id ? 'Update Product Details' : 'Register New Product'}</h2>

//       <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//         {[
//           { key: 'name', label: 'Name' },
//           { key: 'description', label: 'Description' },
//           { key: 'brand', label: 'Brand' },
//           { key: 'category', label: 'Category' },
//           { key: 'subCategory', label: 'Sub-Category' },
//         ].map(({ key, label }) => {
//           const touched = formik.touched[key];
//           const error = formik.errors[key];
//           return (
//             <div key={key}>
//               <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>{label}:</label>
//               <input
//                 name={key}
//                 type="text"
//                 {...formik.getFieldProps(key)}
//                 style={inputStyle(touched && error)}
//               />
//               {touched && error ? <div style={errorStyle}>{error}</div> : null}
//             </div>
//           );
//         })}

//         {/* Price */}
//         <div>
//           <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Price:</label>
//           <input
//             name="price"
//             type="number"
//             step="0.01"
//             {...formik.getFieldProps('price')}
//             style={inputStyle(formik.touched.price && formik.errors.price)}
//           />
//           {formik.touched.price && formik.errors.price ? (
//             <div style={errorStyle}>{formik.errors.price}</div>
//           ) : null}
//         </div>

//         {/* Optional numbers */}
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
//           <div>
//             <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Stock in Hand:</label>
//             <input
//               name="stockInHand"
//               type="number"
//               min="0"
//               step="1"
//               {...formik.getFieldProps('stockInHand')}
//               style={inputStyle(formik.touched.stockInHand && formik.errors.stockInHand)}
//             />
//             {formik.touched.stockInHand && formik.errors.stockInHand ? (
//               <div style={errorStyle}>{formik.errors.stockInHand}</div>
//             ) : null}
//           </div>

//           <div>
//             <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Reorder Level:</label>
//             <input
//               name="reorderLevel"
//               type="number"
//               min="0"
//               step="1"
//               {...formik.getFieldProps('reorderLevel')}
//               style={inputStyle(formik.touched.reorderLevel && formik.errors.reorderLevel)}
//             />
//             {formik.touched.reorderLevel && formik.errors.reorderLevel ? (
//               <div style={errorStyle}>{formik.errors.reorderLevel}</div>
//             ) : null}
//           </div>
//         </div>

//         {/* Internal Status (p_status) */}
//         <div>
//           <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Internal Status (p_status):</label>
//           <select
//             {...formik.getFieldProps('status')}
//             style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
//           >
//             <option value="ACTIVE">Active (1)</option>
//             <option value="INACTIVE">Inactive (0)</option>
//           </select>
//         </div>

//         {/* Listing Status (l_status) — shown for clarity; will be defaulted to 0 on create */}
//         <div>
//           <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Listing Status (l_status):</label>
//           <select
//             {...formik.getFieldProps('listing')}
//             style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
//           >
//             <option value="LAUNCHED">Launched (1)</option>
//             <option value="NOT_LAUNCHED">Not Launched (0)</option>
//           </select>
//         </div>

//         <button
//           type="submit"
//           style={{
//             padding: '12px',
//             backgroundColor: '#0f172a',
//             color: 'white',
//             marginTop: '10px',
//             border: 'none',
//             borderRadius: '6px',
//             cursor: 'pointer',
//             fontSize: '1rem',
//             fontWeight: 'bold',
//           }}
//         >
//           {id ? 'Save Changes' : 'Submit Product'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default PostProduct;



import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import ProductService from '../../services/ProductService';

// Helper to compute next productid in P### format (e.g., P006 → P007)
const getNextProductId = (list) => {
  if (!Array.isArray(list) || list.length === 0) return 'P001';
  const max = list.reduce((acc, item) => {
    const raw = (typeof item?.productid === 'string' ? item.productid : item?.ProductID) || '';
    const m = raw.trim().match(/^P(\d+)$/);
    const n = m ? parseInt(m[1], 10) : 0;
    return n > acc ? n : acc;
  }, 0);
  return `P${String(max + 1).padStart(3, '0')}`;
};

const PostProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      brand: '',
      category: '',
      subCategory: '',   // maps to 'sub-category' for JSON
      price: '',
      stockInHand: '',
      reorderLevel: '',
      status: 'INACTIVE',       // UI → p_status (0/1)
      listing: 'NOT_LAUNCHED',  // UI → l_status (0/1); will be forced to 0 on create
    },
    enableReinitialize: true,

    validate: (values) => {
      const errors = {};
      if (!values.name?.trim()) errors.name = 'Product Name is required';
      if (!values.description?.trim()) errors.description = 'Description is required';
      if (!values.brand?.trim()) errors.brand = 'Brand is required';
      if (!values.category?.trim()) errors.category = 'Category is required';
      if (!values.subCategory?.trim()) errors.subCategory = 'Sub-Category is required';

      const p = Number(values.price);
      if (values.price === '' || Number.isNaN(p)) {
        errors.price = 'Price is required';
      } else if (p <= 0) {
        errors.price = 'Price must be a positive number';
      }

      const sih = values.stockInHand === '' ? null : Number(values.stockInHand);
      if (sih !== null && (Number.isNaN(sih) || sih < 0)) {
        errors.stockInHand = 'Stock in hand must be zero or a positive number';
      }

      const rl = values.reorderLevel === '' ? null : Number(values.reorderLevel);
      if (rl !== null && (Number.isNaN(rl) || rl < 0)) {
        errors.reorderLevel = 'Reorder level must be zero or a positive number';
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        const now = new Date().toISOString();

        // UI → numeric flags
        const p_status = values.status === 'ACTIVE' ? 1 : 0;
        let l_status = values.listing === 'LAUNCHED' ? 1 : 0;

        // Build payload in JSON shape exactly
        const basePayload = {
          name: values.name.trim(),
          description: values.description.trim(),
          brand: values.brand.trim(),
          category: values.category.trim(),
          'sub-category': values.subCategory.trim(),
          price: Number(values.price),
          stockInHand: values.stockInHand === '' ? 0 : Number(values.stockInHand),
          reorderLevel: values.reorderLevel === '' ? 0 : Number(values.reorderLevel),
          p_status,
          updatedAt: now,
        };

        if (id) {
          // ----- UPDATE (PATCH) -----
          const payload = { ...basePayload, l_status }; // respect UI listing in edit
          await ProductService.updateProduct(id, payload); // now PATCH /products/:id
          alert('Product Updated!');
        } else {
          // ----- CREATE -----
          // Force default l_status=0 (Not launched)
          l_status = 0;

          // Get product list for next productid
          let products = [];
          try {
            products = await ProductService.getProducts(); // returns array
          } catch {
            const res = await ProductService.getAllProducts().catch(() => null);
            products = Array.isArray(res?.data) ? res.data : [];
          }

          const productid = getNextProductId(products);

          const payload = {
            ...basePayload,
            l_status,     // 0 by default on create
            productid,
            createdAt: now,
          };

          await ProductService.postProducts(payload);
          alert('Product Registered!');
        }

        navigate('/admindashboard/inventory');
      } catch (err) {
        console.error('Product save error:', err);
        alert('Failed to save product. Check console for details.');
      }
    },
  });

  // Prefill on edit
  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const productRes = await ProductService.getProductById(id);
        const product =
          // If your service returns Axios response, switch to productRes.data
          productRes?.data ? productRes.data : productRes;

        formik.setValues({
          name: product?.name ?? '',
          description: product?.description ?? '',
          brand: product?.brand ?? '',
          category: product?.category ?? '',
          subCategory:
            product?.['sub-category'] ??
            product?.subCategory ??
            product?.SubCategory ??
            '',
          price: product?.price ?? '',
          stockInHand:
            typeof product?.stockInHand === 'number' ? String(product.stockInHand) : '',
          reorderLevel:
            typeof product?.reorderLevel === 'number' ? String(product.reorderLevel) : '',
          status: product?.p_status === 1 ? 'ACTIVE' : 'INACTIVE',
          listing: product?.l_status === 1 ? 'LAUNCHED' : 'NOT_LAUNCHED',
        });
      } catch (err) {
        console.error('Load product error:', err);
        alert('Failed to load product.');
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const errorStyle = { color: 'red', fontSize: '0.85rem', marginTop: '4px' };
  const inputStyle = (hasError) => ({
    width: '100%',
    padding: '8px',
    border: hasError ? '1px solid red' : '1px solid #ccc',
    borderRadius: '4px',
  });

  return (
    <div className="container" style={{ maxWidth: '640px', margin: '0 auto', padding: '20px' }}>
      <h2>{id ? 'Update Product Details' : 'Register New Product'}</h2>

      <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {[
          { key: 'name', label: 'Name' },
          { key: 'description', label: 'Description' },
          { key: 'brand', label: 'Brand' },
          { key: 'category', label: 'Category' },
          { key: 'subCategory', label: 'Sub-Category' },
        ].map(({ key, label }) => {
          const touched = formik.touched[key];
          const error = formik.errors[key];
          return (
            <div key={key}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>{label}:</label>
              <input
                name={key}
                type="text"
                {...formik.getFieldProps(key)}
                style={inputStyle(touched && error)}
              />
              {touched && error ? <div style={errorStyle}>{error}</div> : null}
            </div>
          );
        })}

        {/* Price */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Price:</label>
          <input
            name="price"
            type="number"
            step="0.01"
            {...formik.getFieldProps('price')}
            style={inputStyle(formik.touched.price && formik.errors.price)}
          />
          {formik.touched.price && formik.errors.price ? (
            <div style={errorStyle}>{formik.errors.price}</div>
          ) : null}
        </div>

        {/* Optional numbers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Stock in Hand:</label>
            <input
              name="stockInHand"
              type="number"
              min="0"
              step="1"
              {...formik.getFieldProps('stockInHand')}
              style={inputStyle(formik.touched.stockInHand && formik.errors.stockInHand)}
            />
            {formik.touched.stockInHand && formik.errors.stockInHand ? (
              <div style={errorStyle}>{formik.errors.stockInHand}</div>
            ) : null}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Reorder Level:</label>
            <input
              name="reorderLevel"
              type="number"
              min="0"
              step="1"
              {...formik.getFieldProps('reorderLevel')}
              style={inputStyle(formik.touched.reorderLevel && formik.errors.reorderLevel)}
            />
            {formik.touched.reorderLevel && formik.errors.reorderLevel ? (
              <div style={errorStyle}>{formik.errors.reorderLevel}</div>
            ) : null}
          </div>
        </div>

        {/* Internal Status (p_status) */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Internal Status (p_status):</label>
          <select
            {...formik.getFieldProps('status')}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="ACTIVE">Active (1)</option>
            <option value="INACTIVE">Inactive (0)</option>
          </select>
        </div>

        {/* Listing Status (l_status) — shown for edit clarity; will be 0 by default on create */}
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Listing Status (l_status):</label>
          <select
            {...formik.getFieldProps('listing')}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="LAUNCHED">Launched (1)</option>
            <option value="NOT_LAUNCHED">Not Launched (0)</option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            padding: '12px',
            backgroundColor: '#0f172a',
            color: 'white',
            marginTop: '10px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold',
          }}
        >
          {id ? 'Save Changes' : 'Submit Product'}
        </button>
      </form>
    </div>
  );
};

export default PostProduct;
