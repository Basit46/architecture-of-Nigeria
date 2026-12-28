import type { Metadata } from "next";
import { BannerLink } from "@/components/banner-link";
import { Credit } from "@/components/credit";
import { Display } from "@/components/display";
import { Facts } from "@/components/facts";
import layout from "@/components/layout.module.css";
import { Photo, PhotoPanel } from "@/components/photo";
import { PlacePanel } from "@/components/place-details";
import { SiteHeader } from "@/components/site-header";
import { getPlace, pickFacts } from "@/lib/places";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Future",
  description:
    "Buildings still going up: towers on the Lagos waterfront, a city on land taken from the sea, and a tower in Abuja.",
};

export default function FuturePage() {
  return (
    <main>
      <section
        id="lagos-waterfront-tower"
        data-tone="ochre"
        className={`${layout.stage} ${styles.hero}`}
      >
        <SiteHeader section="future" />
        <div className={styles.heroPhoto}>
          <Photo
            place="lagos-waterfront-tower"
            preload
            position="45% 50%"
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </div>
        <Display as="h1" className={styles.title}>
          Future
        </Display>
        <div className={styles.heroText}>
          <p className={layout.remark}>
            Everything in this room was still being built when it was photographed.
          </p>
          <p>A tower going up beside the lagoon, Lagos.</p>
          <Credit place="lagos-waterfront-tower" />
        </div>
      </section>

      <section id="lagos-lagoon-cranes" className={styles.full}>
        <Photo place="lagos-lagoon-cranes" position="50% 45%" sizes="100vw" />
        <div data-tone="ink" className={styles.fullText}>
          <Display size="large">
            Cranes over
            <br />
            the water
          </Display>
          <p>Several towers rising at once on the Lagos waterfront.</p>
          <Credit place="lagos-lagoon-cranes" />
        </div>
      </section>

      <section id="eko-atlantic-skyline" className={layout.split}>
        <PhotoPanel place="eko-atlantic-skyline" position="45% 8%" />
        <div data-tone="cream" className={`${layout.pad} ${layout.spread} ${styles.sea}`}>
          <Display className={styles.seaTitle}>
            Land from
            <br />
            the sea
          </Display>
          <div>
            <p className={layout.lead}>Eko Atlantic, Lagos</p>
            <p className={styles.seaCopy}>
              Sand pumped from the seabed in front of Bar Beach makes about 9 km² of new land, held
              by a sea wall around 8.4 km long.
            </p>
            <Facts
              items={pickFacts(getPlace("eko-atlantic-skyline"), ["Planned for", "Developer"])}
            />
            <Credit place="eko-atlantic-skyline" />
          </div>
        </div>
      </section>

      <section id="lagos-coastal-tower" className={`${styles.full} ${styles.fullRight}`}>
        <Photo place="lagos-coastal-tower" position="50% 55%" sizes="100vw" />
        <div data-tone="sky" className={styles.fullText}>
          <p className={layout.remark}>A tower alone on new land by the ocean, Lagos.</p>
          <Credit place="lagos-coastal-tower" />
        </div>
      </section>

      <section id="millennium-tower" className={layout.split}>
        <PlacePanel place="millennium-tower" tone="plaster">
          Work began in 2006, and the tower was topped out in 2014.
        </PlacePanel>
        <PhotoPanel place="millennium-tower" position="50% 40%" />
      </section>

      <section id="foundation-plan" className={styles.full}>
        <Photo place="foundation-plan" sizes="100vw" />
        <div data-tone="forest" className={styles.fullText}>
          <Display size="large">
            Rooms
            <br />
            in block
          </Display>
          <p>The low walls of an unfinished building already mark out its rooms.</p>
          <Credit place="foundation-plan" />
        </div>
      </section>

      <BannerLink
        href="/earth-and-thatch"
        eyebrow="Start again"
        title="Earth and thatch"
        tone="crimson"
      />
    </main>
  );
}
