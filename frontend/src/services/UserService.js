import axios from "axios";

class UserService {
  constructor() {
    this.url = "http://localhost:3001/users";
  }

  getUsers() {
    return axios.get(this.url);
  }

  getUserByUserId(userId) {
    return axios.get(`${this.url}?userId=${userId}`);
  }

  getUserByUsername(username) {
    return axios.get(`${this.url}?username=${username}`);
  }

  postUser(userData){
    return axios.post(this.url, userData);
  }

}

const userService = new UserService();
export default userService;
