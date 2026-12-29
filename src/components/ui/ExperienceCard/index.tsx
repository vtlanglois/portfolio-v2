import {
  MapPinSimpleAreaIcon,
  TimerIcon,
  CalendarDotsIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ExperienceItem } from "@/types/experienceTypes";
import Card from "../Card";
import TagList from "../TagList";
import Figure from "../Figure";

export default function ExperienceCard({
  experience,
  flipped = false,
}: {
  experience: ExperienceItem;
  /** Puts the image before the text on large screens */
  flipped?: boolean;
}) {
  const { image } = experience;

  // Without an image, the text takes up the whole card
  const columns = !image
    ? ""
    : flipped
      ? "lg:grid-cols-[24rem_minmax(0,1fr)]"
      : "lg:grid-cols-[minmax(0,1fr)_24rem]";

  return (
    <Card className={`grid grid-cols-1 ${columns} gap-4`}>
      <ExperienceDetails experience={experience} />
      {image && (
        // The text stays first in the HTML, so screen readers and mobile
        // always get it before the image. Only the visual order flips.
        <div
          className={`w-full max-w-sm mx-auto ${flipped ? "lg:order-first" : ""}`}
        >
          <Figure
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="384px"
          >
            {image.caption}
          </Figure>
        </div>
      )}
    </Card>
  );
}

/** The role, dates, descriptions, and skills */
function ExperienceDetails({ experience }: { experience: ExperienceItem }) {
  const skillsLabelId = `${experience.id}-skills-label`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-row items-center justify-between gap-1 flex-wrap">
        <h3 className="text-xl font-semibold text-balance">
          {experience.role} at <i>{experience.company}</i>
        </h3>
      </div>
      <span className="inline-flex items-center gap-1">
        <CalendarDotsIcon
          className="colored-icon"
          weight="duotone"
          aria-hidden
        />
        <p>{experience.dates}</p>
      </span>
      <p className="text-sm inline-flex items-center gap-1">
        <MapPinSimpleAreaIcon
          className="colored-icon"
          weight="duotone"
          aria-hidden
        />
        {experience.location},
        <TimerIcon className="colored-icon" weight="duotone" aria-hidden />
        {experience.duration}
      </p>
      <div className="flex flex-col gap-2">
        {experience.descriptions.map((description, index) => (
          <div key={`${experience.id}-description-${index}`}>{description}</div>
        ))}
      </div>
      <span id={skillsLabelId} className="sr-only">
        Skills for {experience.role} at {experience.company}
      </span>
      <TagList
        className="max-w-prose"
        labelledBy={skillsLabelId}
        tags={experience.tags}
      />
    </div>
  );
}
