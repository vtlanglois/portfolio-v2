"use client";
import { CODEPEN_URL, GITHUB_URL, LINKEDIN_URL } from "@/constants";
import Container from "../../ui/Container";
import {
  CodepenLogoIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import "./styles.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  return (
    <footer data-last-section="4">
      <svg
        id="footer-divider"
        width="100%"
        viewBox="0 0 680 42"
        preserveAspectRatio="xMidYMax slice"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-[-4px]"
      >
        <path
          d="M-10 45 L-10 12 Q60 2 150 8 Q220 14 280 6 Q320 1 360 8 Q410 16 480 7 Q570 -2 690 14 L690 45 Z"
          fill="var(--footer)"
          className="section-hill"
        ></path>
      </svg>

      <div className="bg-(--footer) text-white">
        <Container>
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-4 pb-4 lg:pb-8">
            <p className="text-center lg:text-start text-sm">
              Made by Vincent Langlois. <br />
              Built with Next.js, React, Tailwind CSS, and more! <br />
              Inspired by Frutiger Aero, nature, and similar 2000s aesthetics.
            </p>
            <ul className="text-sm underline hidden lg:block">
              <li>
                <Link
                  href="/"
                  className="font-bold"
                  aria-current={pathname === "/" ? "page" : undefined}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="ps-1"
                  aria-current={pathname === "/#about" ? "location" : undefined}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#skills"
                  className="ps-1"
                  aria-current={
                    pathname === "/#skills" ? "location" : undefined
                  }
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="ps-1"
                  aria-current={
                    pathname === "/#experience" ? "location" : undefined
                  }
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="font-bold"
                  aria-current={pathname === "/projects" ? "page" : undefined}
                >
                  Projects
                </Link>
              </li>
            </ul>
            <div className="flex flex-row gap-6 justify-center items-center">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Link to Vincent's GitHub profile"
              >
                <GithubLogoIcon
                  size={32}
                  weight="duotone"
                  className="text-slate-50"
                />
              </a>
              <a
                href={CODEPEN_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Link to Vincent's Codepen profile"
              >
                <CodepenLogoIcon
                  size={32}
                  weight="duotone"
                  className="text-slate-50"
                />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Link to Vincent's LinkedIn profile"
              >
                <LinkedinLogoIcon
                  size={32}
                  weight="duotone"
                  className="text-slate-50"
                />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
