import { calculateProgress } from "./roadmapProgress";

export function calculateDashboardAnalytics(
  roadmaps = []
) {
  let totalTopics = 0;
  let completedTopics = 0;

  let totalModules = 0;
  let completedModules = 0;

  let completedRoadmaps = 0;
  let ongoingRoadmaps = 0;
  let notStartedRoadmaps = 0;

  const roadmapDetails = [];
  const activity = [];

  for (let i = 0; i < roadmaps.length; i++) {
    const roadmap = roadmaps[i];

    const modules = Array.isArray(
      roadmap.roadmapJSON?.modules
    )
      ? roadmap.roadmapJSON.modules
      : [];

    const completed = Array.isArray(
      roadmap.completedTopics
    )
      ? roadmap.completedTopics
      : [];

    const progress = calculateProgress(
      modules,
      completed
    );

    totalTopics += progress.totalTopics;
    completedTopics += progress.completedCount;

    totalModules += modules.length;
    completedModules += progress.completedModules;

    let status = "not-started";

    if (
      progress.totalTopics > 0 &&
      progress.completedCount === progress.totalTopics
    ) {
      status = "completed";
      completedRoadmaps++;

    } else if (progress.completedCount > 0) {
      status = "ongoing";
      ongoingRoadmaps++;

    } else {
      notStartedRoadmaps++;
    }

    roadmapDetails.push({
      ...roadmap,
      progress,
      status,
    });

    for (let j = 0; j < completed.length; j++) {
      const item = completed[j];

      const module = modules[item.moduleIndex];

      const topic = module?.topics?.[item.topicIndex];

      if (!topic || !item.completedAt) {
        continue;
      }

      activity.push({
        roadmapId: roadmap._id,
        roadmapTitle: roadmap.roadmapJSON?.title,
        moduleName: module.name,
        topic,
        completedAt: item.completedAt,
      });
    }
  }

  activity.sort(
    (a, b) =>
      new Date(b.completedAt) -
      new Date(a.completedAt)
  );

  let overallProgress = 0;

  if (totalTopics > 0) {
    overallProgress = Math.round(
      (completedTopics / totalTopics) * 100
    );
  }

  return {
    totalRoadmaps: roadmaps.length,

    totalTopics,
    completedTopics,
    remainingTopics: totalTopics - completedTopics,

    totalModules,
    completedModules,

    completedRoadmaps,
    ongoingRoadmaps,
    notStartedRoadmaps,

    overallProgress,
    roadmapDetails,
    activity,
  };
}

export function findNextTopic(roadmap) {
  const modules = roadmap.roadmapJSON?.modules || [];

  const completedTopics =
    roadmap.completedTopics || [];

  const completedSet = new Set();

  for (let i = 0; i < completedTopics.length; i++) {
    const item = completedTopics[i];

    completedSet.add(
      `${item.moduleIndex}-${item.topicIndex}`
    );
  }

  for (let i = 0; i < modules.length; i++) {
    const topics = modules[i].topics || [];

    for (let j = 0; j < topics.length; j++) {
      if (!completedSet.has(`${i}-${j}`)) {
        return {
          moduleIndex: i,
          topicIndex: j,
          moduleName: modules[i].name,
          topicName: topics[j],
        };
      }
    }
  }

  return null;
}