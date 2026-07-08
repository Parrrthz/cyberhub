import type { NotesState, TopicNote } from "@/types/notes";

export const NOTES_VERSION = 1 as const;
export const NOTES_EVENT = "cyberhub:notes-change";

export function getNotesStorageKey(userId: string) {
  return `cyberhub-notes:v1:${userId}`;
}

export function createEmptyNotes(): NotesState {
  return { version: NOTES_VERSION, notes: {} };
}

function normalizeNote(value: unknown, topicId: string): TopicNote | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Partial<TopicNote>;
  if (typeof candidate.content !== "string" || !candidate.content.trim()) return null;

  return {
    topicId,
    content: candidate.content,
    updatedAt: typeof candidate.updatedAt === "string" ? candidate.updatedAt : new Date().toISOString(),
  };
}

function normalizeNotes(value: unknown): NotesState {
  if (!value || typeof value !== "object") return createEmptyNotes();
  const candidate = value as { notes?: unknown };
  if (!candidate.notes || typeof candidate.notes !== "object" || Array.isArray(candidate.notes)) return createEmptyNotes();

  const notes = Object.entries(candidate.notes).reduce<Record<string, TopicNote>>((result, [topicId, note]) => {
    const normalized = normalizeNote(note, topicId);
    if (normalized) result[topicId] = normalized;
    return result;
  }, {});

  return { version: NOTES_VERSION, notes };
}

export function readNotes(userId: string): NotesState {
  if (typeof window === "undefined") return createEmptyNotes();

  try {
    const stored = window.localStorage.getItem(getNotesStorageKey(userId));
    return stored ? normalizeNotes(JSON.parse(stored)) : createEmptyNotes();
  } catch {
    return createEmptyNotes();
  }
}

function writeNotes(userId: string, state: NotesState) {
  const normalized = normalizeNotes(state);
  window.localStorage.setItem(getNotesStorageKey(userId), JSON.stringify(normalized));
  window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: { userId } }));
  return normalized;
}

export function saveTopicNote(userId: string, topicId: string, content: string) {
  const current = readNotes(userId);
  const notes = { ...current.notes };

  if (!content.trim()) {
    delete notes[topicId];
  } else {
    notes[topicId] = {
      topicId,
      content,
      updatedAt: new Date().toISOString(),
    };
  }

  return writeNotes(userId, { version: NOTES_VERSION, notes });
}

export function getRecentNotes(state: NotesState) {
  return Object.values(state.notes).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

export function subscribeToNotes(userId: string, listener: () => void) {
  const handleCustomEvent = (event: Event) => {
    const detail = (event as CustomEvent<{ userId?: string }>).detail;
    if (!detail?.userId || detail.userId === userId) listener();
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key === getNotesStorageKey(userId)) listener();
  };

  window.addEventListener(NOTES_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(NOTES_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorage);
  };
}
