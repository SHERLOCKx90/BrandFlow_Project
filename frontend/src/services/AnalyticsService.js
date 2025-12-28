import axios from 'axios';
 
class AnalyticsService {
  constructor() {
    this.url = "http://localhost:3001";
  }
 

  async getAllProducts() {
    try {
      const response = await axios.get(`${this.url}/products`);
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  }
 
  async getAllCampaigns() {
    try {
      const response = await axios.get(`${this.url}/campaigns`);
      return response.data;
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      return [];
    }
  }
 
  async getAllTransactions() {
    try {
      const response = await axios.get(`${this.url}/transactions`);
      return response.data;
    } catch (error) {
      console.error("Error fetching transactions:", error);
      return [];
    }
  }
 
  async getCampaignsPerProduct() {
    const campaigns = await this.getAllCampaigns();
    const products = await this.getAllProducts();
 
    const counts = {};
    const labels = [];
    const values = [];
 
    for (const campaign of campaigns) {
      const pid = campaign.productid;
      counts[pid] = (counts[pid] || 0) + 1;
    }
 
    for (const product of products) {
      labels.push(product.productid);
      values.push(counts[product.productid] || 0);
    }
 
    return { labels, values };
  }
 
  async getRevenuePerProduct() {
    const transactions = await this.getAllTransactions();
    const products = await this.getAllProducts();
 
    const totals = {};
    const labels = [];
    const values = [];
 
    for (const txn of transactions) {
      const pid = txn.productid;
      const amount = Number(txn.totalAmount) || 0;
      totals[pid] = (totals[pid] || 0) + amount;
    }
 
    for (const product of products) {
      labels.push(product.productid);
      values.push(totals[product.productid] || 0);
    }
 
    return { labels, values };
  }
 

  async getTransactionsOverTime() {
    const transactions = await this.getAllTransactions();
 
    const totalsByDate = {};
    const labels = [];
    const values = [];
 
    for (const txn of transactions) {
      const date = txn.transactionDate.slice(0, 10);
      const amount = Number(txn.totalAmount) || 0;
      totalsByDate[date] = (totalsByDate[date] || 0) + amount;
    }
 
    const sortedDates = Object.keys(totalsByDate).sort();
    for (const date of sortedDates) {
      labels.push(date);
      values.push(totalsByDate[date]);
    }
 
    return { labels, values };
  }
 
  async getStockVsReorder() {
    const products = await this.getAllProducts();
 
    const labels = [];
    const stock = [];
    const reorder = [];
 
    for (const product of products) {
      labels.push(product.name);
      stock.push(Number(product.stockInHand) || 0);
      reorder.push(Number(product.reorderLevel) || 0);
    }
 
    return { labels, stock, reorder };
  }
 
  async getSalesPerProduct() {
    const transactions = await this.getAllTransactions();
    const products = await this.getAllProducts();
 
    const totals = {};
    const labels = [];
    const values = [];
 
    for (const txn of transactions) {
      const pid = txn.productid;
      const amount = Number(txn.totalAmount) || 0;
      totals[pid] = (totals[pid] || 0) + amount;
    }
 
    for (const product of products) {
      labels.push(product.productid);
      values.push(totals[product.productid] || 0);
    }
 
    return { labels, values };
  }
 
  // Collect all analytics
  async getAllAnalytics() {
    return {
      campaignsPerProduct: await this.getCampaignsPerProduct(),
      revenuePerProduct: await this.getRevenuePerProduct(),
      transactionsOverTime: await this.getTransactionsOverTime(),
      stockVsReorder: await this.getStockVsReorder(),
      salesPerProduct: await this.getSalesPerProduct()
    };
  }
}
 
const analyticsService = new AnalyticsService();
export default analyticsService;