// import axios from "axios";

// class CampaignService {
//   constructor() {
//     this.url = "http://localhost:3001/campaigns";
//   }

//   getCampaigns() {
//     return axios.get(this.url);
//   }

//   getCampaignById(campaignId) {
//     return axios.get(`${this.url}?campaignID=${campaignId}`);
//   }

//   getCampaignByCode(campCode) {
//     return axios.get(`${this.url}?c_status=${campCode}`);
//   }

//   postCampaign(campData) {
//     return axios.post(this.url, campData);
//   }

//   putCampaignById(id, campData) {
//     return axios.put(`${this.url}?campaignID=${id}`, campData);
//   }
// }

// const campaignService = new CampaignService();
// export default campaignService;



import axios from "axios";

class CampaignService {
  constructor() {
    this.url = "http://localhost:3001/campaigns";
  }

  // List all campaigns
  getCampaigns() {
    return axios.get(this.url);
  }

  // Get campaign by primary id (e.g., "89ba")
  getCampaignById(id) {
    return axios.get(`${this.url}/${id}`);
  }

  // Filter by campaign code (e.g., "CMP-0001")
  getCampaignByCode(code) {
    return axios.get(`${this.url}?campaignID=${encodeURIComponent(code)}`);
  }

  // Filter by status (0=draft,1=live,2=paused)
  getCampaignsByStatus(status) {
    return axios.get(`${this.url}?c_status=${status}`);
  }

  // Create a campaign
  postCampaign(campData) {
    return axios.post(this.url, campData);
  }

  // Partial update (recommended)
  patchCampaignById(id, campData) {
    return axios.patch(`${this.url}/${id}`, campData);
  }

  // Full replace (send the entire resource)
  putCampaignById(id, campData) {
    return axios.put(`${this.url}/${id}`, campData);
  }
}

const campaignService = new CampaignService();
export default campaignService;
