import api from "./axios";

export const uploadResume = (profileId, file) => {
  const formData = new FormData();
  formData.append("resume", file);

  return api.post(`/resume/upload/${profileId}`, formData);
};