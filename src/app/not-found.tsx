import { BannerLink } from "@/components/banner-link";

export default function NotFound() {
  return (
    <main>
      <h1 hidden>Page not found</h1>
      <BannerLink
        href="/"
        eyebrow="There is no building at this address."
        title="Back to the street"
        tone="crimson"
      />
    </main>
  );
}
