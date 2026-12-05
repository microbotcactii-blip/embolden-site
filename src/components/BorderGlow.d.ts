import type { FC, ReactNode } from "react"

export interface BorderGlowProps {
  children?: ReactNode
  className?: string
  edgeSensitivity?: number
  /** HSL triplet, e.g. "40 55 72" */
  glowColor?: string
  backgroundColor?: string
  borderRadius?: number
  glowRadius?: number
  glowIntensity?: number
  coneSpread?: number
  animated?: boolean
  colors?: string[]
  fillOpacity?: number
  /** Embolden addition: always-visible glow, no pointer tracking. */
  alwaysOn?: boolean
  /** Direction (deg) the glow faces when alwaysOn. */
  angle?: number
  /** 0–100 glow strength when alwaysOn. */
  proximity?: number
  /** Seconds for one full orbit of the glow when alwaysOn. */
  spinDuration?: number
}

declare const BorderGlow: FC<BorderGlowProps>
export default BorderGlow
