export interface StorySubchapter {
  id: string;
  title: string;
}

export interface StoryChapter {
  id: string;
  title: string;
  status: "draft" | "published";
  subchapters: readonly StorySubchapter[];
}

export interface StoryPosition {
  chapterId: string;
  subchapterId?: string;
}

export interface StoryBookmark {
  position: StoryPosition;
  createdAt: string;
}

export interface StoryProgress {
  version: 1;
  position: StoryPosition;
  bookmarks: StoryBookmark[];
}
