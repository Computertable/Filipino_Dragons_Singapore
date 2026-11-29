import AboutContent, {
  type CoachProfile,
  type TeamMember,
  type Testimonial,
} from "@/components/AboutContent";
import type { NavLinkItem } from "@/components/Navbar";
import { sanityFetch } from "@/sanity/lib/client";
import {
  COACH_QUERY,
  NAV_PAGES_QUERY,
  TEAM_MEMBERS_QUERY,
  TESTIMONIALS_QUERY,
} from "@/sanity/lib/queries";

export default async function AboutPage() {
  const [teamMembers, testimonials, coach, navLinks] = await Promise.all([
    sanityFetch<TeamMember[]>({ query: TEAM_MEMBERS_QUERY }),
    sanityFetch<Testimonial[]>({ query: TESTIMONIALS_QUERY }),
    sanityFetch<CoachProfile>({ query: COACH_QUERY }),
    sanityFetch<NavLinkItem[]>({ query: NAV_PAGES_QUERY }),
  ]);

  return (
    <AboutContent
      teamMembers={teamMembers || undefined}
      testimonials={testimonials || undefined}
      coach={coach || undefined}
      navLinks={navLinks || undefined}
    />
  );
}
