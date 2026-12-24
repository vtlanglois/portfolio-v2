import type { ReactNode } from "react";
import { TagItem } from "./tagTypes";

export interface ExperienceItem {
  /** Unique identifier for the experience */
  id: string;
  /** Job title */
  role: string;
  /** Employer or organization */
  company: string;
  /** Date range shown on the card */
  dates: string;
  /** Location shown on the card */
  location: string;
  /** Length of the experience shown on the card */
  duration: string;
  /** Renderable descriptions of the work */
  descriptions: ReactNode[];
  /** Skills associated with the experience */
  tags: TagItem[];
  /** Photo shown next to the description. Stored in `public/images/experience` */
  image?: {
    /** Path from the `public` folder, such as `/images/experience/lilly.webp` */
    src: string;
    /** Describes the image for assistive tech */
    alt: string;
    width: number;
    height: number;
    /** Shown below the image, such as a photo credit */
    caption?: ReactNode;
  };
  /** Whether the card should be connected to the next timeline item */
  isTimelineItem?: boolean;
}
