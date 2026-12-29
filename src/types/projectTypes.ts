import { ReactNode } from "react";
import { TagItem } from "./tagTypes";

export interface ProjectItem {
  /** Unique identifier for the project */
  id: string;
  /** Unique path for the projects details page, if one exists */
  slug?: string;
  /**
   * Name of the project. Can be JSX.
   * Keep it a string if the project has a details page, since the page uses it for its metadata.
   */
  name: ReactNode;
  /**
   * Summary of the project. Can be JSX.
   * Keep it a string if the project has a details page, since the page uses it for its metadata.
   */
  summary: ReactNode;
  /** List of tags associated with the project */
  tags: TagItem[];
  /** External URL for the project, such as GitHub repos, itch.io sources, etc. Only one per card */
  externalUrl: string;
  /** Alt text for external link, to provide a better description for assistive tech */
  linkAltText: string;
  /**
   * When the project was worked on, if known.
   * - One month: `Apr 2022`
   * - Steady work: `Feb 2022 - Apr 2022`
   * - Ongoing work: `Apr 2026 - Present`
   * - Work with gaps of two or more months: `Jan 2024, Apr 2024`
   */
  date?: string;
  /** Image shown on `ImageProjectCard`. Should be 1600x900, and stored in `public/images` */
  image?: {
    /** Path from the `public` folder, such as `/images/atlas.webp` */
    src: string;
    /** Describes the image for assistive tech */
    alt: string;
  };
}
