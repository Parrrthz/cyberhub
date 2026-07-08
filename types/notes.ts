export type TopicNote = {
  topicId: string;
  content: string;
  updatedAt: string;
};

export type NotesState = {
  version: 1;
  notes: Record<string, TopicNote>;
};
