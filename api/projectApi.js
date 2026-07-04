import api from "./axios";

export const createProject = (
  projectData
) => {
  return api.post(
    "/project",
    projectData
  );
};
export const deleteProject = (id) => {
  return api.delete(`/project/${id}`);
};