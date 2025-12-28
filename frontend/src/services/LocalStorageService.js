class LocalStorageService {
  static STORAGE_KEYS = {
    USER_ID: "userId",
    USERNAME: "username",
    ROLE: "role",
  };

  static setUser(user) {
    if (!user || !user.userId || !user.username || !user.role) {
      throw new Error("Invalid user object. Must contain userId, username, and role.");
    }
    localStorage.setItem(this.STORAGE_KEYS.USER_ID, user.userId);
    localStorage.setItem(this.STORAGE_KEYS.USERNAME, user.username);
    localStorage.setItem(this.STORAGE_KEYS.ROLE, user.role);
  }

  static handleLogin(user) {
    this.setUser(user);
    window.dispatchEvent(new Event("auth-change"));
  }

  static getUserId() {
    return localStorage.getItem(this.STORAGE_KEYS.USER_ID);
  }

  static getUsername() {
    return localStorage.getItem(this.STORAGE_KEYS.USERNAME);
  }

  static getRole() {
    return localStorage.getItem(this.STORAGE_KEYS.ROLE);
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

  static logout() {
    localStorage.removeItem(this.STORAGE_KEYS.USER_ID);
    localStorage.removeItem(this.STORAGE_KEYS.USERNAME);
    localStorage.removeItem(this.STORAGE_KEYS.ROLE);
    window.dispatchEvent(new Event("auth-change"));
  }

  static getDashboardPath() {
    if (this.isSales()) return "/marketdashboard";
    if (this.isAdmin()) return "/admindashboard";
    return null;
  }

  static getUserData() {
    return {
      userId: this.getUserId(),
      username: this.getUsername(),
      role: this.getRole(),
    };
  }

  static reset() {
    this.logout();
  }
}

export default LocalStorageService;
