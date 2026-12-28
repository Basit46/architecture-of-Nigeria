import type { Metadata } from "next";
import { BannerLink } from "@/components/banner-link";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import { Facts } from "@/components/facts";
import layout from "@/components/layout.module.css";
import { SiteHeader } from "@/components/site-header";
import type { Tone } from "@/data/rooms";
import type { Fact } from "@/data/types";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "National Theatre, Lagos",
  description:
    "A concrete saddle built for FESTAC ’77, neglected for decades and reopened in 2025.",
};

const TIMELINE: { year: number; event: string; tone: Tone }[] = [
  {
    year: 1973,
    event: "Contract signed with a Bulgarian state firm.",
    tone: "teal",
  },
  { year: 1976, event: "Completed, in time for the festival.", tone: "sun" },
  { year: 1977, event: "FESTAC ’77 fills it.", tone: "crimson" },
  { year: 2024, event: "Renamed after Wole Soyinka.", tone: "rose" },
  {
    year: 2025,
    event: "Reopens on 1 October after a long restoration.",
    tone: "sky",
  },
];

const THEATRE_FACTS: Fact[] = [
  {
    label: "Name today",
    value: "Wole Soyinka Centre for Culture and the Creative Arts",
  },
  { label: "Location", value: "Iganmu, Lagos" },
  { label: "Contract", value: "24 April 1973" },
  { label: "Lead architect", value: "Stefan Kolchev" },
  { label: "Contractor", value: "Technoexportstroy, Bulgaria" },
  { label: "Main hall", value: "5,000 seats" },
  { label: "Structure", value: "Reinforced concrete" },
  { label: "Renamed", value: "July 2024" },
  { label: "Reopened", value: "1 October 2025" },
];

export default function NationalTheatrePage() {
  return (
    <main>
      <section data-tone="clay" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="independence" />
        <Display as="h1" className={styles.title}>
          National <br />
          Theatre
        </Display>
        <Cutout place="national-theatre" preload className={styles.theatre} />
        <div className={styles.heroText}>
          <p>Iganmu, Lagos, 2020.</p>
          <Credit place="national-theatre" />
        </div>
      </section>

      <ol aria-label="Timeline" className={styles.timeline}>
        {TIMELINE.map(({ year, event, tone }) => (
          <li key={year} data-tone={tone} className={styles.moment}>
            <Display className={styles.year}>{year}</Display>
            <p>{event}</p>
          </li>
        ))}
      </ol>

      <section className={layout.split}>
        <div data-tone="plaster" className={`${layout.pad} ${layout.spread} ${styles.essay}`}>
          <Display className={styles.essayTitle}>
            A concrete saddle, built for one enormous festival.
          </Display>
          <p className={layout.prose}>
            Nigeria was about to host the second world festival of Black and African arts, and it
            needed a stage for it. The design follows the Palace of Culture and Sports in Varna,
            Bulgaria. Decades of leaks and neglect followed, then a long restoration.
          </p>
        </div>
        <div data-tone="ink" className={`${layout.pad} ${styles.factsPanel}`}>
          <Facts items={THEATRE_FACTS} />
        </div>
      </section>

      <BannerLink
        href="/independence"
        eyebrow="Back to the room"
        title="Independence"
        tone="teal"
      />
    </main>
  );
}
