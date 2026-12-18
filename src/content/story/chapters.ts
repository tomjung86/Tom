import type { StoryChapter } from "@/types/story";

export const chapters = [
  {
    id: "beginning",
    title: "The Beginning",
    status: "draft",
    subchapters: [],
  },
  {
    id: "eurocars",
    title: "Eurocars",
    status: "draft",
    subchapters: [],
  },
  {
    id: "seoul",
    title: "Seoul's Startup Scene",
    status: "draft",
    subchapters: [],
  },
  {
    id: "shapeit",
    title: "SHAPEit",
    status: "draft",
    subchapters: [],
  },
  {
    id: "australia",
    title: "A New Continent",
    status: "draft",
    subchapters: [],
  },
  {
    id: "dsmile",
    title: "Dsmile",
    status: "draft",
    subchapters: [],
  },
  {
    id: "antler",
    title: "Antler",
    status: "draft",
    subchapters: [],
  },
  {
    id: "uber",
    title: "Uber",
    status: "draft",
    subchapters: [],
  },
] as const satisfies readonly StoryChapter[];
