class SessionService {

  static SESSION_KEYS = {
    USER_ID: "userId",
    USERNAME: "username",
    ROLE: "role",
  };

  static setUserSession(user) {
    if (!user || !user.userId || !user.username || !user.role) {
      throw new Error("Invalid user object. Must contain userId, username, and role.");
    }
    sessionStorage.setItem(this.SESSION_KEYS.USER_ID, user.userId);
    sessionStorage.setItem(this.SESSION_KEYS.USERNAME, user.username);
    sessionStorage.setItem(this.SESSION_KEYS.ROLE, user.role);
  }

//   both for admin & sales
  static handleLogin(user){
    this.setUserSession(user);
  }

  static getUserId() {
    return sessionStorage.getItem(this.SESSION_KEYS.USER_ID);
  }

  static getUsername() {
    return sessionStorage.getItem(this.SESSION_KEYS.USERNAME);
  }

  static getRole() {
    return sessionStorage.getItem(this.SESSION_KEYS.ROLE);
  }

  static isAdmin() {
    return this.getRole() === "Admin";
  }

  static isSales() {
    return this.getRole() === "Sales";
  }

  static isLoggedIn() {
    return !!this.getUserId();
  }

  static logoutSession() {
    sessionStorage.removeItem(this.SESSION_KEYS.USER_ID);
    sessionStorage.removeItem(this.SESSION_KEYS.USERNAME);
    sessionStorage.removeItem(this.SESSION_KEYS.ROLE);
  }

  static getDashboardPath() {
    if (this.isSales()) {
      return "/marketdashboard";
    }
    if (this.isAdmin()) {
      return "/admindashboard";
    }
    return null;
  }

  static getSessionData() {
    return {
      userId: this.getUserId(),
      username: this.getUsername(),
      role: this.getRole(),
    };
  }

  static resetSession() {
    this.logoutSession();
  }
}

export default SessionService;
