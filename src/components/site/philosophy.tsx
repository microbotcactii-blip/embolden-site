import { Eyebrow } from "@/components/brand/wordmark"
import { pillars } from "@/data/brand"
import BorderGlow from "@/components/BorderGlow"
import { useTheme } from "@/lib/theme"
import { Reveal } from "./reveal"

/** Each pillar's glow faces a different corner so the row feels lit, not stamped. */
const glowAngles = [0, 120, 240]

export function Philosophy() {
  const { theme } = useTheme()
  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-hidden bg-paper py-16 lg:py-24">
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-14 px-4 text-center sm:px-6">
        <Reveal className="flex flex-col items-center gap-8">
          <Eyebrow>Our philosophy</Eyebrow>
          <h2 id="philosophy-title" className="font-serif text-4xl leading-[1.2] text-heading sm:text-5xl">
            To democratise luxury fragrance for every Indian.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            We craft refined, long-lasting fragrances rooted in Indian identity, making elegance accessible,
            expressive and personal. Because fragrance is not an accessory. It is identity, presence and emotion.
          </p>
          <span aria-hidden="true" className="h-px w-40 bg-gold" />
        </Reveal>

        <div className="grid w-full gap-5 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12} className="h-full">
              <BorderGlow
                alwaysOn
                angle={glowAngles[i]}
                proximity={100}
                spinDuration={9}
                backgroundColor={theme === "dark" ? "#1b3a34" : "#fbf6e7"}
                borderRadius={3}
                glowRadius={22}
                glowIntensity={1}
                coneSpread={22}
                fillOpacity={0.45}
                glowColor="40 72 52"
                colors={["#c6a664", "#b8975a", "#e7d6a6"]}
                className="h-full"
              >
                <div className="flex h-full flex-col items-center gap-3 px-6 py-10">
                  <h3 className={`text-xl font-semibold ${p.color}`}>{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.body}</p>
                </div>
              </BorderGlow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
