import type { Metadata } from "next";
import type { ComponentProps } from "react";
import { BannerLink } from "@/components/banner-link";
import { CourtyardPlan } from "@/components/courtyard-plan";
import { Credit } from "@/components/credit";
import { Cutout } from "@/components/cutout";
import { Display } from "@/components/display";
import { Facts } from "@/components/facts";
import layout from "@/components/layout.module.css";
import { Photo, PhotoPanel } from "@/components/photo";
import { PlaceDetails, PlacePanel } from "@/components/place-details";
import { SiteHeader } from "@/components/site-header";
import type { Tone } from "@/data/rooms";
import { getPlace, pickFacts, type PlaceId } from "@/lib/places";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "How we live",
  description:
    "Compounds, storey houses, face-me-I-face-you, flats and estates, and the Lagos of glass towers and new landmarks.",
};

const PLANS: {
  kind: ComponentProps<typeof CourtyardPlan>["kind"];
  title: string;
  description: string;
}[] = [
  {
    kind: "compound",
    title: "Compound",
    description:
      "Rooms open onto a shared court. Cooking, visiting and weddings happen in the middle.",
  },
  {
    kind: "hall",
    title: "Brazilian house",
    description:
      "The court gets a roof. A wide hall takes its place, and one family owns the whole house.",
  },
  {
    kind: "corridor",
    title: "Face-me-I-face-you",
    description:
      "The hall narrows to a corridor and every room is let on its own. Kitchen and bathroom are shared.",
  },
];

const LAGOS_VIEWS: { place: PlaceId; tone: Tone }[] = [
  { place: "lagos-island-street", tone: "plaster" },
  { place: "falomo-and-five-cowrie-creek", tone: "teal" },
  { place: "lagos-rooftops-and-palms", tone: "rose" },
];

function LagosView({ place: id, tone }: (typeof LAGOS_VIEWS)[number]) {
  const place = getPlace(id);
  const [{ value: year }] = pickFacts(place, ["Photographed"]);
  return (
    <article id={id} data-tone={tone}>
      <PhotoPanel place={id} className={styles.viewPhoto} />
      <div className={layout.pad}>
        <Display size="medium">{place.name}</Display>
        <p className={styles.viewText}>
          {place.location}, {year}.
        </p>
        <Credit place={id} />
      </div>
    </article>
  );
}

export default function HomesPage() {
  return (
    <main>
      <section id="banana-island" data-tone="rose" className={`${layout.stage} ${styles.hero}`}>
        <SiteHeader section="how-we-live" />
        <Display as="h1" className={styles.title}>
          How we live
        </Display>
        <div className={styles.heroPhoto}>
          <Photo place="banana-island" preload position="50% 60%" sizes="100vw" />
        </div>
        <div className={styles.heroText}>
          <p>Banana Island, Lagos.</p>
          <Credit place="banana-island" />
        </div>
      </section>

      <section data-tone="plaster" className={styles.plans}>
        <Display className={styles.plansTitle}>
          The courtyard
          <br />
          kept shrinking.
        </Display>
        <ol className={styles.planList}>
          {PLANS.map(({ kind, title, description }) => (
            <li key={kind}>
              <CourtyardPlan kind={kind} />
              <Display as="h3" className={styles.planTitle}>
                {title}
              </Display>
              <p className={styles.planText}>{description}</p>
            </li>
          ))}
        </ol>
        <p className={styles.planNote}>Simplified plans, drawn to show the idea.</p>
      </section>

      <section id="abeokuta-rooftops" className={styles.panorama}>
        <Photo place="abeokuta-rooftops" position="50% 60%" sizes="100vw" />
        <div data-tone="clay" className={styles.panoramaText}>
          <Display size="large">Abeokuta</Display>
          <p>Plastered walls, iron sheet, granite. 2019.</p>
          <Credit place="abeokuta-rooftops" />
        </div>
      </section>

      <section data-tone="blue" className={styles.balconies}>
        <PhotoPanel
          id="lagos-storey-houses"
          place="lagos-storey-houses"
          className={styles.balconyPhoto}
        />
        <PhotoPanel id="enugu-flats" place="enugu-flats" className={styles.balconyPhoto} />
        <div className={`${layout.pad} ${layout.spread}`}>
          <Display className={styles.balconyTitle}>
            Upstairs, the balcony stands in for the yard.
          </Display>
          <div className={styles.balconyText}>
            <div>
              <p>Storey houses, Lagos, 2022.</p>
              <Credit place="lagos-storey-houses" />
            </div>
            <div>
              <p>Walk-up flats with burglar bars and block screens, Enugu, 2025.</p>
              <Credit place="enugu-flats" />
            </div>
          </div>
        </div>
      </section>

      <section id="abuja-single-storey-row" className={styles.row}>
        <Photo place="abuja-single-storey-row" position="50% 70%" sizes="100vw" />
        <PlacePanel
          place="abuja-single-storey-row"
          tone="crimson"
          size="medium"
          className={styles.rowDetails}
        />
      </section>

      <section data-tone="sun">
        <Display className={styles.gateTitle}>
          One household,
          <br />
          one gate.
        </Display>
        <div className={styles.estates}>
          <PhotoPanel
            place="osapa-london"
            sizes="(max-width: 900px) 100vw, 64vw"
            className={styles.estatePhoto}
          />
          <PhotoPanel place="abuja-new-district" className={styles.estatePhoto} />
        </div>
        <div className={`${layout.split} ${layout.gap} ${layout.pad} ${layout.deep}`}>
          <div id="osapa-london">
            <PlaceDetails place="osapa-london" size="medium" />
            <Credit place="osapa-london" />
          </div>
          <div id="abuja-new-district">
            <PlaceDetails place="abuja-new-district" size="medium" />
            <Credit place="abuja-new-district" />
          </div>
        </div>
      </section>

      <section id="makoko" data-tone="forest">
        <Display className={styles.waterTitle}>On the water</Display>
        <PhotoPanel place="makoko" sizes="100vw" className={styles.waterPhoto} />
        <div className={`${layout.split} ${layout.gap} ${layout.pad} ${layout.deep}`}>
          <div>
            <p className={layout.lead}>Makoko, Lagos Lagoon</p>
            <Facts items={pickFacts(getPlace("makoko"), ["Type", "Settled", "Photographed"])} />
            <Credit place="makoko" />
          </div>
          <p className={styles.waterText}>
            The state demolished many of these homes between December 2025 and February 2026.
            Thousands of people were displaced.
          </p>
        </div>
      </section>

      <section
        id="civic-centre-towers"
        data-tone="sky"
        className={`${layout.stage} ${styles.upward}`}
      >
        <Display className={styles.upwardTitle}>Upward</Display>
        <Cutout
          place="civic-centre-towers"
          sizes="(max-width: 900px) 80vw, 40vw"
          className={styles.towers}
        />
        <div className={styles.upwardText}>
          <p className={layout.remark}>Lagos builds upward on the little land it has.</p>
          <p>Civic Centre Towers, Victoria Island. Interstate Architects, 2015.</p>
          <Credit place="civic-centre-towers" />
        </div>
      </section>

      <section id="john-randle-centre" data-tone="crimson">
        <PhotoPanel place="john-randle-centre" sizes="100vw" className={styles.randlePhoto} />
        <div className={`${layout.split} ${layout.gap} ${layout.pad} ${layout.deep}`}>
          <Display className={styles.randleTitle}>The roof grows out of the ground.</Display>
          <div>
            <p className={layout.lead}>John Randle Centre, Onikan, Lagos</p>
            <Facts
              items={pickFacts(getPlace("john-randle-centre"), ["Opened", "Architects", "Use"])}
            />
            <Credit place="john-randle-centre" />
          </div>
        </div>
      </section>

      <section
        id="our-lady-of-perpetual-help"
        data-tone="blue"
        className={`${layout.stage} ${styles.church}`}
      >
        <Display className={styles.churchTitle}>
          Sunday, in
          <br />
          concrete
        </Display>
        <Cutout place="our-lady-of-perpetual-help" className={styles.churchImage} />
        <div className={styles.churchText}>
          <p className={layout.lead}>Our Lady of Perpetual Help, Lagos</p>
          <Facts
            items={pickFacts(getPlace("our-lady-of-perpetual-help"), [
              "Type",
              "Photographed",
              "Architect",
            ])}
          />
          <Credit place="our-lady-of-perpetual-help" />
        </div>
      </section>

      <section id="victoria-island" className={styles.skyline}>
        <Photo place="victoria-island" position="50% 20%" sizes="100vw" />
        <div data-tone="ink" className={styles.skylineText}>
          <Display size="large">
            Victoria
            <br />
            Island
          </Display>
          <p>Lagos, 2022.</p>
          <Credit place="victoria-island" />
        </div>
      </section>

      <section className={styles.views}>
        {LAGOS_VIEWS.map((view) => (
          <LagosView key={view.place} {...view} />
        ))}
      </section>

      <BannerLink href="/future" eyebrow="Next room" title="Future" tone="ochre" />
    </main>
  );
}
