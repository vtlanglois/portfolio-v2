import { div } from "framer-motion/m";
import "./styles.css";

export default function ThemeCircle({ theme }: { theme: string }) {
  return (
    <div className="flex flex-col gap-1 items-center">
      <div data-theme={theme} className="theme-circle shadow-md" />
      <p className="text-xs font-semibold capitalize text-center">{theme}</p>
    </div>
  );
}
