import { assetUrl } from "./site";

export type VideoSourceType = "placeholder" | "mp4" | "vimeo" | "embed";

export type FacilitatorVideo = {
  id: string;
  title: string;
  category: string;
  duration?: string;
  thumbnail: string;
  summary: string;
  sourceType: VideoSourceType;
  /** Official Vimeo embed iframe src (from Vimeo → Share → Embed). */
  embedSrc?: string;
  /** Natural video aspect ratio padding (e.g. "56.25%" for 16:9, "75%" for 4:3). */
  aspectPadding?: string;
  /** Optional Vimeo numeric ID fallback if embedSrc is not set. */
  vimeoId?: string;
  /** Direct MP4 URL when sourceType is "mp4". */
  videoUrl?: string;
};

export const facilitatorVideos: readonly FacilitatorVideo[] = [
  {
    id: "simulation-walkthrough-1",
    title: "Simulation Training — Module 1",
    category: "Facilitator Training",
    duration: "03:31",
    thumbnail: assetUrl("images/hero-ecosystem.jpg"),
    summary:
      "Walkthrough of the simulation setup, interface, and facilitator workflow for running a cohort session.",
    sourceType: "vimeo",
    aspectPadding: "56.25%",
    embedSrc:
      "https://player.vimeo.com/video/1255715935?autopause=0&player_id=0&app_id=58479",
  },
  {
    id: "simulation-walkthrough-2",
    title: "Simulation Training — Module 2",
    category: "Facilitator Training",
    duration: "12:13",
    thumbnail: assetUrl("images/simulations-header.jpg"),
    summary:
      "Deep dive into guiding rounds, participant decisions, and leading effective session debriefs.",
    sourceType: "vimeo",
    aspectPadding: "56.25%",
    embedSrc:
      "https://player.vimeo.com/video/1255716136?autopause=0&player_id=0&app_id=58479",
  },
];
