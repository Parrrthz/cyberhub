import type { LessonStatus, ProgressState } from "@/types/progress";

export const PROGRESS_VERSION = 1 as const;
export const PROGRESS_EVENT = "cyberhub:progress-change";
const RECENT_TOPIC_LIMIT = 12;

export function getProgressStorageKey(userId: string) {
  return `cyberhub-progress:v1:${userId}`;
}

export function createEmptyProgress(): ProgressState {
  return {
    version: PROGRESS_VERSION,
    completedTopicIds: [],
    bookmarkedTopicIds: [],
    recentlyViewedTopicIds: [],
    updatedAt: new Date().toISOString(),
  };
}

function uniqueStrings(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string"))];
}

function normalizeProgress(value: unknown): ProgressState {
  if (!value || typeof value !== "object") return createEmptyProgress();
  const candidate = value as Partial<ProgressState>;

  return {
    version: PROGRESS_VERSION,
    completedTopicIds: uniqueStrings(candidate.completedTopicIds),
    bookmarkedTopicIds: uniqueStrings(candidate.bookmarkedTopicIds),
    recentlyViewedTopicIds: uniqueStrings(candidate.recentlyViewedTopicIds).slice(0, RECENT_TOPIC_LIMIT),
    updatedAt: typeof candidate.updatedAt === "string" ? candidate.updatedAt : new Date().toISOString(),
  };
}

export function readProgress(userId: string): ProgressState {
  if (typeof window === "undefined") return createEmptyProgress();

  try {
    const stored = window.localStorage.getItem(getProgressStorageKey(userId));
    return stored ? normalizeProgress(JSON.parse(stored)) : createEmptyProgress();
  } catch {
    return createEmptyProgress();
  }
}

export function writeProgress(userId: string, progress: ProgressState): ProgressState {
  const normalized = normalizeProgress({ ...progress, updatedAt: new Date().toISOString() });
  window.localStorage.setItem(getProgressStorageKey(userId), JSON.stringify(normalized));
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: { userId } }));
  return normalized;
}

export function setTopicCompletion(userId: string, topicId: string, completed: boolean) {
  const current = readProgress(userId);
  const completedIds = new Set(current.completedTopicIds);

  if (completed) completedIds.add(topicId);
  else completedIds.delete(topicId);

  return writeProgress(userId, {
    ...current,
    completedTopicIds: [...completedIds],
  });
}

export function setTopicBookmark(userId: string, topicId: string, bookmarked: boolean) {
  const current = readProgress(userId);
  const bookmarkedIds = new Set(current.bookmarkedTopicIds);

  if (bookmarked) bookmarkedIds.add(topicId);
  else bookmarkedIds.delete(topicId);

  return writeProgress(userId, {
    ...current,
    bookmarkedTopicIds: [...bookmarkedIds],
  });
}

export function getTopicStatus(progress: ProgressState, topicId: string): LessonStatus {
  if (progress.completedTopicIds.includes(topicId)) return "Completed";
  if (progress.recentlyViewedTopicIds.includes(topicId)) return "In Progress";
  return "Not Started";
}

export function markTopicViewed(userId: string, topicId: string) {
  const current = readProgress(userId);
  const recentlyViewedTopicIds = [
    topicId,
    ...current.recentlyViewedTopicIds.filter((id) => id !== topicId),
  ].slice(0, RECENT_TOPIC_LIMIT);

  if (current.recentlyViewedTopicIds[0] === topicId) return current;
  return writeProgress(userId, { ...current, recentlyViewedTopicIds });
}

export function resetProgress(userId: string) {
  if (typeof window === "undefined") return createEmptyProgress();
  window.localStorage.removeItem(getProgressStorageKey(userId));
  const empty = createEmptyProgress();
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: { userId } }));
  return empty;
}

export function subscribeToProgress(userId: string, listener: () => void) {
  const handleCustomEvent = (event: Event) => {
    const detail = (event as CustomEvent<{ userId?: string }>).detail;
    if (!detail?.userId || detail.userId === userId) listener();
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === getProgressStorageKey(userId)) listener();
  };

  window.addEventListener(PROGRESS_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(PROGRESS_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorage);
  };
}
