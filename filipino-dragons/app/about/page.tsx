import AboutContent, {
  type CoachProfile,
  type TeamMember,
  type Testimonial,
} from "@/components/AboutContent";
import { sanityFetch } from "@/sanity/lib/client";
import {
  COACH_QUERY,
  TEAM_MEMBERS_QUERY,
  TESTIMONIALS_QUERY,
} from "@/sanity/lib/queries";

export default async function AboutPage() {
  const [teamMembers, testimonials, coach] = await Promise.all([
    sanityFetch<TeamMember[]>({ query: TEAM_MEMBERS_QUERY }),
    sanityFetch<Testimonial[]>({ query: TESTIMONIALS_QUERY }),
    sanityFetch<CoachProfile>({ query: COACH_QUERY }),
  ]);

  return (
    <AboutContent
      teamMembers={teamMembers || undefined}
      testimonials={testimonials || undefined}
      coach={coach || undefined}
    />
  );
}
