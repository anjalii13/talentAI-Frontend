import api from "./axios";

export const createSkill = (skillData) => {
  return api.post( "/skill",skillData);
};

export const deleteSkill = (id) => {
  return api.delete(`/skill/${id}`);
};