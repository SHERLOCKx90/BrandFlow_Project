import axios from "axios";

class TransactionService {
  constructor() {
    this.url = "http://localhost:3001/transactions";
  }

  getAllTransactions(){
    return axios.get(this.url);
  }

  getTransactionById(transactionId){
    return axios.get(`${this.url}/${transactionId}`);
  }

  
  getTransactionsByName(transactionName) {
    return axios.get(`${this.url}?username=${transactionName}`);
  }

  postTransaction(transactionData) {
    return axios.post(this.url, transactionData);
  }

}


const transactionService = new TransactionService();
export default transactionService;
