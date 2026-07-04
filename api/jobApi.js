import api from "./axios";

export const searchJobs = (
  keyword
) => {

  return api.get(
    `/jobs/search?keyword=${keyword}`
  );

};