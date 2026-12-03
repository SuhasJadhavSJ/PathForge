import api from "./axiosInstance";

export async function generateRoadmap(formInput) {
  const response = await api.post(
    "/roadmap/generate",
    formInput,
    { timeout: 120000 }
  );

  return response.data;
}

export async function saveRoadmap(roadmap, formInput) {
  const response = await api.post("/roadmap/save", {
    roadmap,
    formInput,
  });

  return response.data;
}

export async function getUserRoadmaps() {
  const response = await api.get("/user/roadmaps");
  return response.data;
}

export async function getRoadmapById(id) {
  const response = await api.get(`/roadmap/view/${id}`);
  return response.data;
}

export async function exploreRoadmaps(params = {}) {
  const response = await api.get("/roadmap/explore", {
    params,
  });

  return response.data;
}

export async function updateRoadmapProgress(
  roadmapId,
  moduleIndex,
  topicIndex,
  completed
) {
  const response = await api.patch(
    `/roadmap/${roadmapId}/progress`,
    {
      moduleIndex,
      topicIndex,
      completed,
    }
  );

  return response.data;
}

export async function deleteRoadmap(roadmapId) {
  const response = await api.delete(
    `/roadmap/${roadmapId}`
  );

  return response.data;
}