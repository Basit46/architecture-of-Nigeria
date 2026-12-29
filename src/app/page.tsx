import { BannerLink } from "@/components/banner-link";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import layout from "@/components/layout.module.css";
import { Photo } from "@/components/photo";
import { PlaceIndex } from "@/components/place-index";
import { SiteHeader } from "@/components/site-header";
import { Street } from "@/components/street";
import { allPlaces } from "@/lib/places";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main>
      <section data-tone="blue" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="home" />
        <Display as="h1" className={styles.title}>
          Ilé Gida Ụlọ
        </Display>
        <Cutout place="gidan-rumfa" preload className={styles.palace} />
      </section>

      <Street />

      <section
        data-tone="clay"
        className={`${layout.stage} ${styles.together}`}
      >
        <Display className={styles.togetherTitle}>
          Palace and
          <br />
          face-me-I-face-you,
          <br />
          same street.
        </Display>
        <div className={styles.corner}>
          <Photo
            place="ife-corner-house"
            position="50% 100%"
            sizes="(max-width: 900px) 100vw, 21vw"
          />
        </div>
        <div className={styles.rooftops}>
          <Photo place="abeokuta-rooftops" />
        </div>
        <div className={styles.courtyard}>
          <Photo
            place="gidan-makama"
            position="38% 50%"
            sizes="(max-width: 900px) 100vw, 60vw"
          />
        </div>
        <div className={styles.togetherText}>
          <p>
            The exhibition starts at the palace and follows the road out, to the
            storey house, the flats and the estate.
          </p>
          <Credit place="ife-corner-house" />
          <Credit place="abeokuta-rooftops" />
          <Credit place="gidan-makama" />
        </div>
      </section>

      <section data-tone="plaster" className={styles.facing}>
        <Display className={styles.faceMe}>Face me,</Display>
        <div className={styles.corridor}>
          <Photo place="enugu-flats" sizes="(max-width: 900px) 100vw, 60vw" />
        </div>
        <Display as="p" className={styles.faceYou}>
          I face you.
        </Display>
        <p className={styles.explanation}>
          Rooms on both sides of one corridor, each let on its own. It grew out
          of Lagos’s Brazilian houses, whose central hall had replaced the
          courtyard.
        </p>
        <div className={styles.pictured}>
          <p>Pictured: flats in Enugu.</p>
          <Credit place="enugu-flats" />
        </div>
      </section>

      <PlaceIndex places={allPlaces} initialId="zazzau-palace" />

      <div className={styles.next}>
        <BannerLink
          href="/earth-and-thatch"
          eyebrow="First room"
          title="Earth and thatch"
          tone="crimson"
        />
      </div>
    </main>
  );
}
