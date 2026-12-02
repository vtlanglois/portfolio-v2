"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sitenav() {
  const pathname = usePathname();
  return (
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
          aria-current={pathname === "/#skills" ? "location" : undefined}
        >
          Skills
        </Link>
      </li>
      <li>
        <Link
          href="/#experience"
          className="ps-1"
          aria-current={pathname === "/#experience" ? "location" : undefined}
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
  );
}
