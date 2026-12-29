import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import layout from "@/components/layout.module.css";
import { BannerLink } from "@/components/banner-link";
import { Photo, PhotoPanel } from "@/components/photo";
import { PlaceDetails, PlacePanel } from "@/components/place-details";
import { SiteHeader } from "@/components/site-header";
import { ZAZZAU_DOOR } from "@/data/details";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Earth and thatch",
  description: "Hausa palaces, Yoruba courts and Igbo mbari, shaped from the ground they stand on.",
};

export default function EarthPage() {
  return (
    <main>
      <section id="gidan-dan-hausa" data-tone="crimson" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="earth-and-thatch" />
        <Display as="h1" className={styles.title}>
          Earth and thatch
        </Display>
        <Cutout place="gidan-dan-hausa" preload className={styles.palace} />
        <div className={styles.intro}>
          <p>Palaces, courts and shrines, shaped from the ground they stand on.</p>
          <p>Gidan Dan Hausa, Kano.</p>
          <Credit place="gidan-dan-hausa" />
        </div>
      </section>

      <section id="zazzau-palace" className={layout.split}>
        <div className={styles.door}>
          <Image
            src={ZAZZAU_DOOR.src}
            alt={ZAZZAU_DOOR.alt}
            fill
            sizes="(max-width: 900px) 100vw, 60vw"
          />
        </div>
        <PlacePanel place="zazzau-palace" tone="sun">
          The patterns stand out from the wall: moulded in plaster, then painted.
        </PlacePanel>
      </section>

      <section data-tone="ochre" className={`${layout.stage} ${styles.year}`}>
        <Display className={styles.yearTitle}>1962</Display>
        <Cutout place="zaria-relief-house" className={styles.reliefHouse} />
        <div className={styles.yearText}>
          <p>
            A house in Zaria. The patterns were raised by hand in wet plaster.
          </p>
          <Link href="/hausa-tubali" className={layout.link}>
            Read about Hausa tubali
          </Link>
          <Credit place="zaria-relief-house" />
        </div>
      </section>

      <section data-tone="crimson">
        <div className={styles.palaces}>
          <PhotoPanel place="gidan-makama" sizes="(max-width: 900px) 100vw, 66vw" />
          <PhotoPanel place="gidan-rumfa" />
        </div>
        <div className={`${layout.split} ${layout.gap} ${layout.pad} ${layout.deep}`}>
          <div id="gidan-makama">
            <PlaceDetails place="gidan-makama" />
            <Credit place="gidan-makama" />
          </div>
          <div id="gidan-rumfa">
            <PlaceDetails place="gidan-rumfa" />
            <Credit place="gidan-rumfa" />
          </div>
        </div>
      </section>

      <section id="mbari-amadioha" data-tone="forest" className={`${layout.stage} ${styles.mbari}`}>
        <Display className={styles.mbariTitle}>
          Built for a god,
          <br />
          then left to the rain.
        </Display>
        <div className={styles.mbariPhoto}>
          <Photo place="mbari-amadioha" position="50% 30%" sizes="(max-width: 900px) 100vw, 72vw" />
        </div>
        <div className={styles.mbariText}>
          <p>
            An mbari is made as an offering. This one was for Amadioha, near Owerri. Once it was
            finished, nobody repaired it.
          </p>
          <Credit place="mbari-amadioha" />
        </div>
      </section>

      <section id="painted-igbo-house" className={layout.split}>
        <PlacePanel place="painted-igbo-house" tone="clay" />
        <PhotoPanel place="painted-igbo-house" />
      </section>

      <section id="osun-grove-gate" data-tone="forest" className={styles.grove}>
        <Photo place="osun-grove-gate" sizes="100vw" />
        <PlacePanel place="osun-grove-gate" tone="forest" className={styles.groveDetails} />
      </section>

      <section className={layout.split}>
        <PhotoPanel place="yoruba-palace-court" />
        <PhotoPanel place="abuja-thatch" className={styles.thatchPhoto} />
        <PlacePanel
          id="yoruba-palace-court"
          place="yoruba-palace-court"
          tone="plaster"
          className={styles.courtDetails}
        />
        <PlacePanel id="abuja-thatch" place="abuja-thatch" tone="sky" />
      </section>

      <section id="benin-palace-altar" className={layout.split}>
        <PlacePanel place="benin-palace-altar" tone="ink" className={styles.altar} />
        <PhotoPanel place="benin-palace-altar" />
      </section>

      <BannerLink
        href="/brazilian-and-colonial"
        eyebrow="Next room"
        title="Brazilian and colonial"
        tone="sun"
      />
    </main>
  );
}
