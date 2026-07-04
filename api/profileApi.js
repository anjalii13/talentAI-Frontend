import api from "./axios";

// ================= CREATE =================
export const createProfile = (profileData) => {
  return api.post("/profile", profileData);
};

// ================= MY PROFILE =================
export const getMyProfile = () => {
  return api.get("/profile/me");
};

// ================= GET ALL PROFILES (DASHBOARD) =================
export const getAllProfiles = () => {
  return api.get("/profiles"); }

// ================= UPDATE OWN PROFILE =================
export const updateProfile = (id, profileData) => {
  return api.put(`/profile/${id}`, profileData);
};

// ================= SEARCH =================
export const searchProfiles = (keyword) => {
  return api.get(`/profile/search?keyword=${keyword}`);
};

// ================= DELETE =================
export const deleteProfile = (id) => {
  return api.delete(`/profile/${id}`);
};

// ================= TOGGLE VISIBILITY ============
// =====
export const toggleProfileVisibility = (id) => {
  return api.put(`/profile/visibility/${id}`);
};

// ================= OPTIONAL (ADMIN ONLY) =================
export const getProfileById = (id) => {
  return api.get(`/profile/${id}`);
};