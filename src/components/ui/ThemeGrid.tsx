import ThemeCircle from "./ThemeCircle"

export default function ThemeGrid({themes}: {
  themes: string[]
}) {
  return <div className="grid grid-cols-3 lg:grid-cols-5 gap-1">
    {themes.map((theme) => {
      return <ThemeCircle key={theme} theme={theme} />
    })}
  </div>
}