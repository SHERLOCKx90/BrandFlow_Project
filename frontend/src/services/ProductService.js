import axios from "axios";
 
class ProductService {
  constructor() {
    this.url = "http://localhost:3001/products";
  }
 
  getAllProducts() {
    return axios.get(this.url);
  }
 
  getProductById(productId) {
    return axios.get(`${this.url}/${productId}`);
  }
 
  getProductByProductName(productName) {
    return axios.get(`${this.url}?username=${productName}`);
  }
 
  postProducts(productData) {
    return axios.post(this.url, productData);
  }
 
  updateProduct(id, payload) {
    return axios.patch(`${this.url}/${id}`, payload).then(res => res.data);
  }
 
  softDeleteProduct(id, productData) {
    const updated = {
      ...productData,
      p_status: 0,
      l_status: 0,
      updatedAt: new Date().toISOString(),
    };
    return axios.put(`${this.url}/${id}`, updated).then(res => res.data);
  }
}
 
const productService = new ProductService();
export default productService;
