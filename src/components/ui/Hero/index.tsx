import "./styles.css";
import Card from "../Card";
import Container from "../Container";

const ridgePaths = {
  rolling:
    "M0 100 L0 58 Q90 20 190 40 Q300 62 400 44 Q520 22 680 50 L680 100 Z",
  sweeping:
    "M0 100 L0 34 Q130 14 260 42 Q400 72 520 52 Q610 37 680 40 L680 100 Z",
} as const;

export type HeroRidge = keyof typeof ridgePaths;

interface HeroProps {
  /** Page title, rendered as the page's h1 */
  title: string;
  /** Short intro shown below the title */
  description?: React.ReactNode;
  /** Shape of the hill behind the title card */
  ridge?: HeroRidge;
  /** Extra content shown below the description, such as tags, dates, or links */
  children?: React.ReactNode;
}

/** Hero for non-home pages. The Home page uses `HomeHero` instead. */
export default function Hero({
  title,
  description,
  ridge = "rolling",
  children,
}: HeroProps) {
  return (
    <section id="hero" className="hero">
      <svg
        className="hero__hill"
        viewBox="0 0 680 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d={ridgePaths[ridge]} className="hill-near" />
      </svg>
      <div className="hero__content">
        <Container>
          <Card variation="default" className="hero__card flex flex-col gap-2">
            <h1 className="text-4xl lg:text-5xl font-bold italic text-balance">
              {title}
            </h1>
            {description && <p className="text-pretty">{description}</p>}
            {children}
          </Card>
        </Container>
      </div>
    </section>
  );
}
