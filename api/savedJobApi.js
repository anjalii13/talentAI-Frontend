import api from "./axios";

export const saveJob = (jobData) => {
  return api.post(
    "/saved-jobs",
    jobData
  );
};

export const getSavedJobs = () => {
  return api.get(
    "/saved-jobs"
  );
};

export const deleteSavedJob = (id) => {
  return api.delete(
    `/saved-jobs/${id}`
  );
};