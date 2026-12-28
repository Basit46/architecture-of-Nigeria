import type { Metadata } from "next";
import Image from "next/image";
import { BannerLink } from "@/components/banner-link";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import { Facts } from "@/components/facts";
import layout from "@/components/layout.module.css";
import { PhotoPanel } from "@/components/photo";
import { PlacePanel } from "@/components/place-details";
import { SiteHeader } from "@/components/site-header";
import { ZAZZAU_DOOR } from "@/data/details";
import type { Fact } from "@/data/types";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Hausa tubali",
  description:
    "Cones of earth laid in wet mud, and patterns redrawn every time a wall is plastered.",
};

const STYLE_FACTS: Fact[] = [
  { label: "Region", value: "Northern Nigeria" },
  {
    label: "Also found in",
    value: "Niger, northern Benin, eastern Burkina Faso",
  },
  { label: "Key cities", value: "Kano, Zaria, Katsina" },
  { label: "High point", value: "19th century" },
  { label: "Types", value: "Mosques, palaces, compounds, city walls" },
  { label: "Materials", value: "Mud brick, mud plaster, palm timber" },
  { label: "Structure", value: "Thick earth walls, ribbed vaults and domes" },
  { label: "Climate", value: "Hot savanna, short rainy season" },
  { label: "Known builder", value: "Babban Gwani Mikaila" },
  { label: "Related style", value: "Sudano-Sahelian" },
  { label: "Sources", value: "Archnet; MIT Dome; Moughtin, 1985" },
];

export default function HausaTubaliPage() {
  return (
    <main>
      <section data-tone="blue" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="earth-and-thatch" />
        <Display as="h1" className={styles.title}>
          Hausa tubali
        </Display>
        <Cutout place="zaria-relief-house" preload className={styles.house} />
        <div className={styles.heroText}>
          <p>House with moulded relief, Zaria, January 1962.</p>
          <Credit place="zaria-relief-house" />
        </div>
      </section>

      <section className={layout.split}>
        <div data-tone="clay" className={`${layout.pad} ${layout.spread} ${styles.essay}`}>
          <Display className={styles.essayTitle}>Cones of earth, laid in wet mud.</Display>
          <div className={layout.prose}>
            <p>
              The thick walls stay cool through the day and give their heat back at night. Builders
              raise patterns in the wet plaster, and each house gets its own.
            </p>
            <p>
              Rain wears the surface away, so the walls are replastered often and the patterns are
              drawn again.
            </p>
          </div>
        </div>
        <div data-tone="sun" className={`${layout.pad} ${styles.factsPanel}`}>
          <Facts items={STYLE_FACTS} />
        </div>
      </section>

      <section className={styles.examples}>
        <div className={styles.example}>
          <div className={styles.door}>
            <Image
              src={ZAZZAU_DOOR.src}
              alt={ZAZZAU_DOOR.alt}
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
            />
          </div>
          <PlacePanel place="zazzau-palace" tone="crimson" size="medium" />
        </div>
        <div className={styles.example}>
          <PhotoPanel place="gobarau-minaret" position="50% 20%" className={styles.minaret} />
          <PlacePanel place="gobarau-minaret" tone="plaster" size="medium" />
        </div>
      </section>

      <BannerLink
        href="/earth-and-thatch"
        eyebrow="Back to the room"
        title="Earth and thatch"
        tone="crimson"
      />
    </main>
  );
}
