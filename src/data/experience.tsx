import { TAGS } from "@/data/skills";
import { ExperienceItem } from "@/types/experienceTypes";

/** Roles shown in the Experience section, newest first */
export const experiences: ExperienceItem[] = [
  {
    id: "eli-lilly",
    role: "Senior Software Engineer",
    company: "Eli Lilly & Company",
    dates: "July 2023 - Present",
    location: "Indianapolis, IN",
    duration: "+3 yrs",
    descriptions: [
      <p className="text-pretty max-w-prose" key="lilly-current">
        Currently revamping the logged-in experience for Lilly users.
      </p>,
      <p className="text-pretty max-w-prose" key="lilly-scalable">
        Worked on developing scalable web applications and systems to enhance
        the customer experience for Lilly&apos;s online services, focusing on
        accessible user interfaces. Led a full-stack development team to deliver
        high-quality software solutions.
      </p>,
      <p className="text-pretty max-w-prose" key="lilly-direct">
        Worked on the initial launch of LillyDirect®. Learned the ropes of
        software development practices and lifecycle in a real-world,
        high-profile project.
      </p>,
    ],
    image: {
      src: "/images/experience/lilly.webp",
      alt: "A tall office building with the Lilly logo on top, behind a green soccer field under a blue sky with clouds",
      width: 768,
      height: 432,
      caption: (
        <>
          The Lilly Corporate Center, taken from Lilly LIFE Center in
          Indianapolis, Indiana. Photo by myself.
        </>
      ),
    },
    tags: [
      TAGS.webDevelopment,
      TAGS.accessibility,
      TAGS.nextjs,
      TAGS.rrv7,
      TAGS.crossFunctionalCollaboration,
      TAGS.codeReview,
      TAGS.teamwork,
      TAGS.adaptability,
    ],
    isTimelineItem: true,
  },
  {
    id: "bcforward",
    role: "Software Engineer Intern",
    company: "BCForward",
    dates: "May 2022 - August 2022",
    location: "Carmel, IN",
    duration: "3mos",
    descriptions: [
      <p className="text-pretty max-w-prose" key="bcforward-case-management">
        Worked on developing features for the Indiana Prosecutor Case Management
        System, focused on enhancing user experience and customer support.
        Reduced customer support calls by the hundreds.
      </p>,
    ],
    image: {
      src: "/images/experience/palladium.webp",
      alt: "A large domed building with columns, behind a pool with fountains",
      width: 1200,
      height: 675,
      caption: (
        <>
          The Palladium in Carmel, Indiana. Photo by TheSongbook,{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:The_Palladium.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            CC BY-SA 3.0
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          .
        </>
      ),
    },
    tags: [
      TAGS.javascript,
      TAGS.react,
      TAGS.nodejs,
      TAGS.sql,
      TAGS.bootstrap,
      TAGS.webDevelopment,
      TAGS.problemSolving,
      TAGS.prototyping,
    ],
    isTimelineItem: true,
  },
  {
    id: "iu-luddy-school",
    role: "Community Outreach Intern",
    company: "IU Luddy School",
    dates: "August 2020 - July 2023",
    location: "Bloomington, IN",
    duration: "2 yrs 11mos",
    descriptions: [
      <p className="text-pretty max-w-prose" key="luddy-outreach">
        Directed and coordinated community outreach programs, focused on
        promoting STEM education and engaging with local schools to inspire the
        next generation of technologists. Engaged students within the Luddy
        school.
      </p>,
    ],
    image: {
      src: "/images/experience/luddy.webp",
      alt: "A long grey building with a glass center, behind a lawn of young trees under a blue sky",
      width: 768,
      height: 432,
      caption: (
        <>
          Luddy Hall, taken from the Mind, Brain, Machine Quadrangle in
          Bloomington, Indiana. Photo by myself.
        </>
      ),
    },
    tags: [
      TAGS.projectManagement,
      TAGS.communication,
      TAGS.teamwork,
      TAGS.educationTech,
      TAGS.adaptability,
    ],
  },
];
