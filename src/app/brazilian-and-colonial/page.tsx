import type { Metadata } from "next";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import { Facts } from "@/components/facts";
import layout from "@/components/layout.module.css";
import { BannerLink } from "@/components/banner-link";
import { Photo, PhotoPanel } from "@/components/photo";
import { SiteHeader } from "@/components/site-header";
import { getPlace, pickFacts } from "@/lib/places";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Brazilian and colonial",
  description:
    "Stucco houses by craftsmen who came home from Brazil, and colonial buildings in Lagos, Calabar and Ibadan.",
};

export default function ColonialPage() {
  return (
    <main>
      <section id="shitta-bey-mosque" data-tone="sun" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="brazilian-and-colonial" />
        <Display as="h1" className={styles.title}>
          Brazilian
          <br />
          and colonial
        </Display>
        <Cutout place="shitta-bey-mosque" preload className={styles.mosque} />
        <div className={styles.heroNotes}>
          <div>
            <p>
              Freed Yoruba families came home from Brazil as trained builders, and gave Lagos its
              curves.
            </p>
            <Credit place="shitta-bey-mosque" />
          </div>
          <p>
            Shitta-Bey Mosque, Lagos Island.
            <br />
            Opened 1894.
            <br />
            Built by João Baptista da Costa.
          </p>
        </div>
      </section>

      <section id="water-house" className={layout.split}>
        <PhotoPanel place="water-house" position="20% 50%" className={styles.tall} />
        <div data-tone="ink" className={`${layout.pad} ${layout.spread}`}>
          <div>
            <Display size="large">
              The house
              <br />
              that sold
              <br />
              water
            </Display>
            <p className={styles.waterPlace}>Water House, Kakawa Street, Lagos</p>
            <Facts items={pickFacts(getPlace("water-house"), ["Style", "Built", "Family"])} />
          </div>
          <div>
            <p className={layout.remark}>
              It had a borehole, and neighbours bought water from the family.
            </p>
            <Credit place="water-house" />
          </div>
        </div>
      </section>

      <section
        id="ife-corner-house"
        data-tone="rose"
        className={`${layout.stage} ${styles.scene} ${styles.corner}`}
      >
        <Display className={styles.sceneTitle}>Corner house</Display>
        <div className={styles.scenePhoto}>
          <Photo
            place="ife-corner-house"
            position="50% 80%"
            sizes="(max-width: 900px) 100vw, 56vw"
          />
        </div>
        <div className={styles.sceneText}>
          <p className={styles.cornerRemark}>
            Fretwork balcony, moulded windows, rusted roof. The photograph names no builder.
          </p>
          <p>Ife, 2024.</p>
          <Credit place="ife-corner-house" />
        </div>
      </section>

      <section
        id="calabar-residency"
        data-tone="moss"
        className={`${layout.stage} ${styles.scene} ${styles.residency}`}
      >
        <Display className={styles.sceneTitle}>
          This house came
          <br />
          by ship.
        </Display>
        <div className={styles.residencyPhoto}>
          <Photo
            place="calabar-residency"
            position="40% 60%"
            sizes="(max-width: 900px) 100vw, 72vw"
          />
        </div>
        <div className={styles.sceneText}>
          <p className={layout.lead}>Old Residency, Calabar</p>
          <Facts
            items={pickFacts(getPlace("calabar-residency"), [
              "Erected",
              "Made in",
              "Material",
              "Use",
            ])}
          />
          <Credit place="calabar-residency" />
        </div>
      </section>

      <section
        id="mapo-hall"
        data-tone="sky"
        className={`${layout.stage} ${styles.scene} ${styles.hill}`}
      >
        <Display className={styles.sceneTitle}>Columns on a hill</Display>
        <Cutout place="mapo-hall" className={styles.sceneImage} />
        <div className={styles.sceneText}>
          <p className={layout.lead}>Mapo Hall, Ibadan</p>
          <Facts items={pickFacts(getPlace("mapo-hall"), ["Style", "Built", "Engineer"])} />
          <Credit place="mapo-hall" />
        </div>
      </section>

      <section
        id="lagos-cathedral"
        data-tone="blue"
        className={`${layout.stage} ${styles.scene} ${styles.cathedral}`}
      >
        <Display className={styles.sceneTitle}>
          Twenty-
          <br />
          two years
          <br />
          to finish
        </Display>
        <div className={styles.scenePhoto}>
          <Photo
            place="lagos-cathedral"
            position="50% 35%"
            sizes="(max-width: 900px) 100vw, 52vw"
          />
        </div>
        <div className={styles.sceneText}>
          <p className={layout.lead}>Cathedral Church of Christ, Marina, Lagos</p>
          <Facts items={pickFacts(getPlace("lagos-cathedral"), ["Built", "Architect"])} />
          <Credit place="lagos-cathedral" />
        </div>
      </section>

      <BannerLink href="/independence" eyebrow="Next room" title="Independence" tone="teal" />
    </main>
  );
}
