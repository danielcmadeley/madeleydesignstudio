// Defaults for the original slides, whose documents predate per-slide taglines.
export const heroTaglines = {
  aec: "Calculation tools that leave a clear trail.",
  marketing: "A website your team can keep up to date.",
  software: "Software that fits how your team actually works.",
}

export function defaultHeroTagline(id: string) {
  return Object.hasOwn(heroTaglines, id)
    ? heroTaglines[id as keyof typeof heroTaglines]
    : undefined
}
