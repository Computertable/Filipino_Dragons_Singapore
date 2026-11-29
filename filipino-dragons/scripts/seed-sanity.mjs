/**
 * One-time seed script to import existing hardcoded content and images from `public/`
 * into your Sanity dataset.
 *
 * Usage:
 *   1. Fill in NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and
 *      SANITY_API_WRITE_TOKEN in `.env.local`
 *   2. Run from `filipino-dragons/`:
 *      node --env-file=.env.local scripts/seed-sanity.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || projectId === "your-project-id" || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-01-01",
  token,
  useCdn: false,
});

const publicDir = path.resolve(process.cwd(), "public");

async function uploadImage(relPath) {
  const filePath = path.join(publicDir, relPath.replace(/^\//, ""));
  if (!fs.existsSync(filePath)) {
    throw new Error(`Image not found: ${filePath}`);
  }
  console.log(`  Uploading ${relPath}...`);
  const stream = fs.createReadStream(filePath);
  const asset = await client.assets.upload("image", stream, {
    filename: path.basename(filePath),
  });
  return {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
  };
}

async function seed() {
  console.log("Seeding Events...");
  const events = [
    {
      id: "tampines-race",
      title: "Tampines Race",
      date: "2026-01-10",
      coverImage: "/images/events/tampines-race-1.webp",
      photos: [
        "/images/events/tampines-race-1.webp",
        "/images/events/tampines-race-2.webp",
        "/images/events/tampines-race-3.webp",
      ],
    },
    {
      id: "unang-sagwan",
      title: "Unang Sagwan",
      date: "2026-01-18",
      coverImage: "/images/events/unang-sagwan-1.webp",
      photos: [
        "/images/events/unang-sagwan-1.webp",
        "/images/events/unang-sagwan-2.webp",
        "/images/events/unang-sagwan-3.webp",
        "/images/events/unang-sagwan-4.webp",
      ],
    },
    {
      id: "newbie",
      title: "Newbie",
      date: "2026-01-25",
      coverImage: "/images/events/newbie-1.webp",
      photos: [
        "/images/events/newbie-1.webp",
        "/images/events/newbie-2.webp",
        "/images/events/newbie-3.webp",
      ],
    },
    {
      id: "century-race",
      title: "Century Race",
      date: "2026-03-07",
      coverImage: "/images/events/century-race-1.webp",
      photos: [
        "/images/events/century-race-1.webp",
        "/images/events/century-race-2.webp",
        "/images/events/century-race-3.webp",
        "/images/events/century-race-4.webp",
      ],
    },
    {
      id: "cleanup",
      title: "Cleanup",
      date: "2026-03-29",
      coverImage: "/images/events/cleanup-1.webp",
      photos: [
        "/images/events/cleanup-1.webp",
        "/images/events/cleanup-2.webp",
      ],
    },
    {
      id: "awakening",
      title: "Awakening",
      date: "2026-04-05",
      coverImage: "/images/events/awakening-1.webp",
      photos: [
        "/images/events/awakening-1.webp",
        "/images/events/awakening-2.webp",
        "/images/events/awakening-3.webp",
      ],
    },
  ];

  for (const ev of events) {
    const coverAsset = await uploadImage(ev.coverImage);
    const photoAssets = [];
    for (const p of ev.photos) {
      const uploaded = await uploadImage(p);
      photoAssets.push({ ...uploaded, _key: path.basename(p) });
    }
    await client.createOrReplace({
      _id: `event-${ev.id}`,
      _type: "event",
      title: ev.title,
      slug: { _type: "slug", current: ev.id },
      date: ev.date,
      coverImage: coverAsset,
      photos: photoAssets,
    });
  }

  console.log("Seeding Team Members...");
  const team = [
    { name: "Raimond Babol", role: "President", category: "executive", image: "/team/raim.webp", order: 1 },
    { name: "James Gonzales", role: "Secretary", category: "executive", image: "/team/James.webp", order: 2 },
    { name: "Josef Zuela", role: "Treasurer", category: "executive", image: "/team/josef.webp", order: 3 },
    { name: "Orland Glovasa", role: "Team Captain", category: "steering", image: "/team/orland.webp", order: 4 },
    { name: "Carlo Selabao", role: "Men's Vice Captain", category: "steering", image: "/team/carlo.webp", order: 5 },
    { name: "Jacyl Bisquera", role: "Women's Captain", category: "steering", image: "/team/jacyl_compressed.webp", order: 6 },
    { name: "Louisa Andrade", role: "Women's Vice Captain", category: "steering", image: "/team/ice.webp", order: 7 },
    { name: "Ariel Macapagal", role: "Membership", category: "leads", image: "/team/ariel.webp", order: 8 },
    { name: "Clint Maceda", role: "Creative & Comms", category: "leads", image: "/team/clint.webp", order: 9 },
    { name: "Mickee Nadal Balagot", role: "Sponsorship", category: "leads", image: "/team/tallmickee-Photoroom.png", order: 10 },
    { name: "Aloha Hermano", role: "Equipment & Safety", category: "leads", image: "/team/aloha_compressed.webp", order: 11 },
    { name: "Nelson Pomentil", role: "External", category: "leads", image: "/team/iton.webp", order: 12 },
    { name: "Alan Albania", role: "Events", category: "leads", image: "/team/alan_compressed.webp", order: 13 },
  ];

  for (const m of team) {
    const img = await uploadImage(m.image);
    await client.createOrReplace({
      _id: `team-${m.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
      _type: "teamMember",
      name: m.name,
      role: m.role,
      category: m.category,
      image: img,
      order: m.order,
    });
  }

  console.log("Seeding Coach...");
  const coachImg = await uploadImage("/team/coach_raphael.jpeg");
  await client.createOrReplace({
    _id: "coach-raphael",
    _type: "coach",
    name: "Coach Raphael",
    subtitle: "Technical Leadership",
    image: coachImg,
    introQuote:
      '"Please join us in giving a warm welcome to our new coach— Coach Raphael! 🎉"',
    bioParagraphs: [
      "With dragon boating roots dating back to 1996, he paddled with SAFSA, NUS Varsity (Captain), and Team Singapore from 2003–2005. He has been coaching since 2003, working with SCB corporate teams and leading SDBA DOP programmes.",
      "He is an SDBA Certified Steersman, SG Coach Level 1 (Dragon Boat), Canoe 1-Star certified, and a Recreational Dragon Boat & Orientation Instructor.",
    ],
    tagline: "Welcome to FDS, Coach Raphael! @raphael_limwx",
  });

  console.log("Seeding Testimonials...");
  const testimonials = [
    {
      author: "Brye",
      joined: "Joined 2015",
      quote:
        "I never thought I will be this active living a healthy lifestyle. This Sport changed my life big time. I found a new Family with FDS!",
      order: 1,
    },
    {
      author: "Alfie",
      joined: "Joined 2016",
      quote:
        "I consider the team as my second family in Singapore. I never imagined in my life that I will be surrounded by active, competitive and friendly individuals with a common goal of winning a gold in every competition.",
      order: 2,
    },
    {
      author: "JENSEN",
      joined: "Joined 2023",
      quote:
        "Being a new joiner, FDS helped in providing that balance I needed and motivation to pursue DB. Thankful to be part of this community!",
      order: 3,
    },
  ];
  for (const t of testimonials) {
    await client.createOrReplace({
      _id: `testimonial-${t.author.toLowerCase()}`,
      _type: "testimonial",
      ...t,
    });
  }

  console.log("Seeding Sponsors, Partners & Affiliations...");
  const sponsors = [
    { name: "Hazonas", category: "sponsor", logo: "/logos/hazonas.png", link: "https://www.hazonas.com/", order: 1 },
    { name: "Al Capone's", category: "sponsor", logo: "/logos/alcapones.png", link: "https://alcaponesg.com/pages/locations", order: 2 },
    { name: "Dot", category: "sponsor", logo: "/logos/dot.png", link: "https://www.facebook.com/dalaine.ong", order: 3 },
    { name: "RD Fitness", category: "partner", logo: "/logos/RD_Fitness_RED.png", link: "https://rd-fitness.com/", order: 4 },
    { name: "SDBA", category: "affiliation", logo: "/logos/SDBA.png", link: "https://www.hazonas.com/", order: 5 },
    { name: "IDBF", category: "affiliation", logo: "/logos/IDBC.png", link: "https://alcaponesg.com/pages/locations", order: 6 },
  ];
  for (const s of sponsors) {
    const logo = await uploadImage(s.logo);
    await client.createOrReplace({
      _id: `sponsor-${s.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
      _type: "sponsor",
      name: s.name,
      category: s.category,
      logo,
      link: s.link,
      order: s.order,
    });
  }

  console.log("Seeding Training Schedule...");
  const sessions = [
    {
      id: "ground-protocol",
      title: "Ground Protocol",
      days: "Tuesday & Thursday",
      type: "Land Training",
      tag: "Power",
      description:
        "Strength and conditioning designed for explosive power in the boat.",
      image: "/LandTraining.webp",
      order: 1,
    },
    {
      id: "endurance-run",
      title: "Endurance Run",
      days: "Wednesday",
      type: "Run Club",
      tag: "Stamina",
      description:
        "Building the engine. High-intensity cardio to outlast the competition.",
      image: "/WednesdayRun.webp",
      order: 2,
    },
    {
      id: "water-combat",
      title: "Water Combat",
      days: "Saturday & Sunday",
      type: "Boat Training",
      tag: "Technical",
      description:
        "The main arena. Technical precision and synchronization on the water.",
      image: "/WaterTraining.webp",
      order: 3,
    },
  ];
  for (const ses of sessions) {
    const img = await uploadImage(ses.image);
    await client.createOrReplace({
      _id: `training-${ses.id}`,
      _type: "trainingSession",
      title: ses.title,
      days: ses.days,
      type: ses.type,
      tag: ses.tag,
      description: ses.description,
      image: img,
      order: ses.order,
    });
  }

  console.log("Seeding Site Settings & IBM Event...");
  const heroImg = await uploadImage("/hero-bg.jpg");
  const ibmPoster = await uploadImage("/ibm/poster.png");
  const ibmShirt = await uploadImage("/ibm/shirt.png");

  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    heroImage: heroImg,
    youtubeVideoUrl: "https://www.youtube.com/watch?v=PMmG52TrrGA",
    ibmEventDate: "Sunday, 7 June 2026",
    ibmEventLocation: "PAssion WaVe @ Bedok Reservoir",
    ibmPosterImage: ibmPoster,
    ibmThemeSubtitle: "2026 Official Theme",
    ibmThemeTitle: "Panagbenga",
    ibmThemeDescription:
      'Panagbenga is an annual flower festival celebrated every February which takes place in Baguio City, Philippines. The term "Panagbenga" comes from a Kankanaey term meaning "season of blooming". This festival reflects the history, traditions and values of Baguio and the Cordilleras. It lasts over a month long and flourishes through community spirit involvement.',
    ibmShirtImage: ibmShirt,
    ibmEntryDeadline: "April 18, 2026",
    ibmRegistrationUrl: "https://form.jotform.com/260247324845458",
  });

  console.log("Done! All content has been seeded to Sanity.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
