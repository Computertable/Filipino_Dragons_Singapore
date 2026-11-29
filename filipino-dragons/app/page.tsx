import Navbar, { type NavLinkItem } from "@/components/Navbar";
import Hero from "@/components/Hero";
import ParallaxSection from "@/components/ParallaxSection";
import SponsorSection, { type SponsorItem } from "@/components/Sponsors";
import EventsSection, { type Race } from "@/components/EventsSection";
import VideoSection from "@/components/Video";
import Footer from "@/components/Footer";
import TrainingSection, { type TrainingSession } from "@/components/WhyJoinUs";
import JoinBreaker from "@/components/JoinBreaker";
import { sanityFetch } from "@/sanity/lib/client";
import {
  EVENTS_QUERY,
  NAV_PAGES_QUERY,
  SITE_SETTINGS_QUERY,
  SPONSORS_QUERY,
  TRAINING_SESSIONS_QUERY,
} from "@/sanity/lib/queries";

interface SiteSettingsData {
  heroImage?: string;
  youtubeVideoUrl?: string;
}

export default async function Home() {
  const [events, allSponsors, trainingSessions, siteSettings, navLinks] =
    await Promise.all([
      sanityFetch<Race[]>({ query: EVENTS_QUERY }),
      sanityFetch<SponsorItem[]>({ query: SPONSORS_QUERY }),
      sanityFetch<TrainingSession[]>({ query: TRAINING_SESSIONS_QUERY }),
      sanityFetch<SiteSettingsData>({ query: SITE_SETTINGS_QUERY }),
      sanityFetch<NavLinkItem[]>({ query: NAV_PAGES_QUERY }),
    ]);

  const sponsors = allSponsors?.filter((s) => s.category === "sponsor");
  const partners = allSponsors?.filter((s) => s.category === "partner");
  const affiliations = allSponsors?.filter((s) => s.category === "affiliation");

  return (
    <main>
      <Navbar extraLinks={navLinks || undefined} />
      <Hero heroImage={siteSettings?.heroImage || undefined} />

      <ParallaxSection />
      <VideoSection videoUrl={siteSettings?.youtubeVideoUrl || undefined} />
      <TrainingSection sessions={trainingSessions || undefined} />
      <EventsSection events={events || undefined} />

      <JoinBreaker />
      <SponsorSection
        sponsors={sponsors}
        partners={partners}
        affiliations={affiliations}
      />
      <Footer />
    </main>
  );
}