import api from "./axios";

export const askAI = (
  profileId,
  question
) => {
  return api.post(
    '/ai/chat',
    {
      question
    }
  );
};
export const getSkillSuggestions = () => {
  return api.get("/ai/suggest-skills");
};