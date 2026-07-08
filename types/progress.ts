export type LearningRole =
  | "VAPT"
  | "SOC"
  | "DFIR"
  | "Cloud Security"
  | "Blue Team"
  | "Red Team";

export type LessonDifficulty = "Beginner" | "Intermediate" | "Advanced" | "Practice";

export type LessonStatus = "Not Started" | "In Progress" | "Completed";

export type LearningTopic = {
  id: string;
  title: string;
  href: string;
  role: LearningRole;
  module: string;
  estimatedReadingTime: number;
  difficulty: LessonDifficulty;
};

export type ProgressState = {
  version: 1;
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  recentlyViewedTopicIds: string[];
  updatedAt: string;
};
