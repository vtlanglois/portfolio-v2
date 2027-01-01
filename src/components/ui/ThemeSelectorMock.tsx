import {
  ArrowFatRightIcon,
  ShuffleIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import Card from "./Card";
import Orb from "./Orb";
import { ThemeIcon } from "./ThemeIcon";

/**
 * A still, open copy of `ThemeSelector` in one theme, for showing how the
 * selector changes between themes. Nothing is clickable, and screen readers
 * get one label instead of the buttons.
 */
export default function ThemeSelectorMock({
  theme,
  label,
}: {
  /** Theme to show, such as `bliss` or `kinetic` */
  theme: string;
  /** Name shown under the mock, such as "Bliss" */
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        data-theme={theme}
        className="theme-scope pointer-events-none"
        role="img"
        aria-label={`The theme selector in the ${label} theme`}
      >
        <div aria-hidden="true">
          <Card size="small" variation="interface" className="flex flex-row">
            <Orb
              tag="div"
              data-ui-action="theme-current"
              className="themed-ui-control mr-2"
            >
              <ThemeIcon theme={theme} />
            </Orb>
            <span className="flex flex-row gap-1 md:gap-2">
              <Orb
                tag="div"
                data-ui-action="previous"
                className="themed-ui-control"
              >
                <ArrowFatRightIcon
                  size={32}
                  weight="duotone"
                  className="rotate-180"
                />
              </Orb>
              <Orb
                tag="div"
                data-ui-action="next"
                className="themed-ui-control"
              >
                <ArrowFatRightIcon size={32} weight="duotone" />
              </Orb>
              <Orb
                tag="div"
                data-ui-action="random"
                className="themed-ui-control"
              >
                <ShuffleIcon size={32} />
              </Orb>
            </span>
            <Orb
              tag="div"
              data-ui-action="toggle"
              data-ui-state="open"
              className="themed-ui-control ml-1 md:ml-2"
            >
              <XIcon size={32} />
            </Orb>
          </Card>
        </div>
      </div>
      <p className="text-sm font-semibold">{label}</p>
    </div>
  );
}
