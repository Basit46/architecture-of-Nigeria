import type { Metadata } from "next";
import Link from "next/link";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import { Facts } from "@/components/facts";
import layout from "@/components/layout.module.css";
import { BannerLink } from "@/components/banner-link";
import { PhotoPanel } from "@/components/photo";
import { PlacePanel } from "@/components/place-details";
import { SiteHeader } from "@/components/site-header";
import { getPlace, pickFacts } from "@/lib/places";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Independence",
  description:
    "Buildings from the years around independence, from university campuses to Cocoa House and the National Theatre.",
};

export default function IndependencePage() {
  return (
    <main>
      <section data-tone="teal" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="independence" />
        <Display as="h1" className={styles.title}>
          Independence
        </Display>
        <Cutout place="national-theatre" preload className={styles.theatre} />
        <div className={styles.heroText}>
          <p>
            National Theatre, Lagos.{" "}
            <Link href="/national-theatre" className={layout.link}>
              Read its story
            </Link>
          </p>
          <Credit place="national-theatre" />
        </div>
      </section>

      <section id="kenneth-dike-library" className={layout.split}>
        <PlacePanel place="kenneth-dike-library" tone="ochre">
          Ibadan’s new university was built for shade.
        </PlacePanel>
        <PhotoPanel place="kenneth-dike-library" position="62% 50%" className={styles.library} />
      </section>

      <section data-tone="plaster">
        <Display className={styles.campusTitle}>
          A campus that
          <br />
          shades itself
        </Display>
        <div id="ife-administration" className={styles.campusRow}>
          <PhotoPanel
            place="ife-administration"
            position="50% 40%"
            sizes="(max-width: 900px) 100vw, 62vw"
            className={styles.campusPhoto}
          />
          <PlacePanel place="ife-administration" tone="teal" size="medium" />
        </div>
        <div id="ife-senate-building" className={`${styles.campusRow} ${styles.campusRowReversed}`}>
          <PlacePanel place="ife-senate-building" tone="sky" size="medium" />
          <PhotoPanel
            place="ife-senate-building"
            sizes="(max-width: 900px) 100vw, 62vw"
            className={styles.campusPhoto}
          />
        </div>
      </section>

      <section id="cocoa-house" data-tone="clay" className={styles.cocoa}>
        <PhotoPanel place="cocoa-house" className={styles.cocoaPhoto} />
        <div className={`${layout.pad} ${layout.spread}`}>
          <Display className={styles.cocoaTitle}>
            Paid for
            <br />
            in cocoa
          </Display>
          <div className={styles.cocoaText}>
            <p className={layout.lead}>Cocoa House, Ibadan</p>
            <Facts
              items={pickFacts(getPlace("cocoa-house"), [
                "Opened",
                "Height",
                "Builder",
                "First called",
              ])}
            />
            <Credit place="cocoa-house" />
          </div>
        </div>
      </section>

      <section
        id="national-mosque"
        data-tone="crimson"
        className={`${layout.stage} ${styles.mosque}`}
      >
        <Display className={styles.mosqueTitle}>
          A capital
          <br />
          gets its
          <br />
          skyline
        </Display>
        <Cutout place="national-mosque" className={styles.mosqueImage} />
        <div className={styles.mosqueText}>
          <p className={layout.lead}>National Mosque, Abuja</p>
          <Facts
            items={pickFacts(getPlace("national-mosque"), ["Completed", "Designers", "Minarets"])}
          />
          <Credit place="national-mosque" />
        </div>
      </section>

      <section id="necom-house" className={layout.split}>
        <PlacePanel place="necom-house" tone="sky">
          The tallest building in West Africa when it was finished. The spire on top is a beacon
          for ships coming into Lagos Harbour.
        </PlacePanel>
        <PhotoPanel place="necom-house" position="58% 50%" />
      </section>

      <BannerLink href="/how-we-live" eyebrow="Next room" title="How we live" tone="rose" />
    </main>
  );
}
