// src/Services/WorkspaceService.js
import API from "./api";

export const getWorkspaces = async () => {
  const response = await API.get(`/Workspace`);
  return response.data;
};
