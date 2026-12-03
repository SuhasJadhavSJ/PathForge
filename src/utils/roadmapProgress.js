export function calculateProgress(
  modules = [],
  completedTopics = []
) {
  let totalTopics = 0;
  let completedCount = 0;
  let completedModules = 0;

  const moduleProgress = [];

  const completedSet = new Set();

  for (let i = 0; i < completedTopics.length; i++) {
    const topic = completedTopics[i];

    completedSet.add(
      `${topic.moduleIndex}-${topic.topicIndex}`
    );
  }

  for (let i = 0; i < modules.length; i++) {
    const topics = modules[i].topics || [];

    let moduleCompleted = 0;

    totalTopics += topics.length;

    for (let j = 0; j < topics.length; j++) {
      if (completedSet.has(`${i}-${j}`)) {
        moduleCompleted++;
        completedCount++;
      }
    }

    let percentage = 0;

    if (topics.length > 0) {
      percentage = Math.round(
        (moduleCompleted / topics.length) * 100
      );
    }

    if (
      topics.length > 0 &&
      moduleCompleted === topics.length
    ) {
      completedModules++;
    }

    moduleProgress.push({
      total: topics.length,
      completed: moduleCompleted,
      percentage,
    });
  }

  let percentage = 0;

  if (totalTopics > 0) {
    percentage = Math.round(
      (completedCount / totalTopics) * 100
    );
  }

  return {
    totalTopics,
    completedCount,
    completedModules,
    percentage,
    moduleProgress,
  };
}