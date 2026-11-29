import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CMS Editor Guide | Filipino Dragons (Singapore)",
  description:
    "How to update events, photos, team members, sponsors, and custom pages in Sanity Studio.",
};

export default function CMSGuidePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#F4C430] selection:text-black">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-black/60 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logos/fds_logo_whiteText.png"
              alt="Filipino Dragons Singapore"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/studio"
              className="font-montserrat text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-full bg-[#F4C430] text-black hover:bg-white transition-colors"
            >
              Open Studio
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 space-y-20">
        {/* Hero */}
        <section className="border-b border-white/10 pb-12">
          <p className="font-montserrat text-xs font-black uppercase tracking-[0.3em] text-[#F4C430] mb-4">
            FDS Website Handbook
          </p>
          <h1 className="font-moderniz text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-[0.9] mb-6">
            Content <br />
            <span className="text-transparent [-webkit-text-stroke:1px_#F4C430] md:[-webkit-text-stroke:2px_#F4C430]">
              Editor Guide
            </span>
          </h1>
          <p className="font-montserrat text-neutral-300 text-base md:text-lg max-w-2xl leading-relaxed">
            Everything you need to update race photos, ManComm profiles,
            sponsors, training schedules, IBM details, and new pages on{" "}
            <span className="text-white font-semibold">
              filipinodragons.org.sg
            </span>{" "}
            without touching any code.
          </p>
        </section>

        {/* 1. Logging In & Publishing */}
        <section className="space-y-8">
          <div>
            <span className="font-montserrat text-xs font-black uppercase tracking-[0.25em] text-[#F4C430]">
              01 / Getting Started
            </span>
            <h2 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter mt-2">
              Logging In &amp; Publishing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-3">
              <p className="font-moderniz text-sm text-[#F4C430]">Step 1</p>
              <h3 className="font-moderniz text-lg uppercase">Open Studio</h3>
              <p className="font-montserrat text-sm text-neutral-300 leading-relaxed">
                Go to{" "}
                <span className="text-white font-semibold break-all">
                  filipinodragons.org.sg/studio
                </span>{" "}
                and sign in with the Google, GitHub, or email account invited
                to the FDS Sanity workspace.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-3">
              <p className="font-moderniz text-sm text-[#F4C430]">Step 2</p>
              <h3 className="font-moderniz text-lg uppercase">
                Pick a Section
              </h3>
              <p className="font-montserrat text-sm text-neutral-300 leading-relaxed">
                Use the left sidebar to choose what to edit: Custom Pages,
                Events &amp; Photo Galleries, Training Schedule, ManComm, Coach,
                Testimonials, Sponsors, or Site Settings.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#F4C430] text-black space-y-3">
              <p className="font-moderniz text-sm opacity-70">Step 3</p>
              <h3 className="font-moderniz text-lg uppercase">Hit Publish</h3>
              <p className="font-montserrat text-sm font-medium leading-relaxed">
                Changes auto-save as drafts, so visitors won&apos;t see them
                until you click the green <strong>Publish</strong> button at the
                bottom-right. Live updates appear in 1–2 seconds.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Updating Existing Content */}
        <section className="space-y-8">
          <div>
            <span className="font-montserrat text-xs font-black uppercase tracking-[0.25em] text-[#F4C430]">
              02 / Everyday Updates
            </span>
            <h2 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter mt-2">
              Managing Site Sections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-montserrat">
            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-lg uppercase text-white">
                Events &amp; Photo Galleries
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Add a title, click <strong>Generate</strong> for the slug, pick
                the Event Date (events sort newest-first automatically), upload
                a Cover Photo, and drag-and-drop multiple photos into{" "}
                <strong>Gallery Photos</strong>.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-lg uppercase text-white">
                ManComm &amp; Coach Profile
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Update committee members under{" "}
                <strong>ManComm / Team Members</strong>. Pick their group
                (Executive, Steering, or Leads) and set{" "}
                <strong>Display Order</strong> (lower numbers appear first).
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-lg uppercase text-white">
                Sponsors, Partners &amp; Affiliations
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Upload the organization logo, paste their website or social URL,
                and pick the category (Sponsor, Partner, or Affiliation).
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-lg uppercase text-white">
                Site Settings &amp; IBM Event
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                One central place to swap the homepage Hero photo, homepage
                YouTube video URL, and all IBM event info (date, venue, poster,
                theme, shirt, deadline, Jotform link, and Rules PDF).
              </p>
            </div>
          </div>
        </section>

        {/* 3. Creating a New Page */}
        <section className="space-y-8">
          <div>
            <span className="font-montserrat text-xs font-black uppercase tracking-[0.25em] text-[#F4C430]">
              03 / Page Builder
            </span>
            <h2 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter mt-2">
              Creating a New Page
            </h2>
          </div>

          <div className="p-8 md:p-10 rounded-[2rem] bg-white/[0.04] border border-white/10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-montserrat text-sm text-neutral-300 leading-relaxed">
              <div className="space-y-3">
                <h3 className="font-moderniz text-base uppercase text-[#F4C430]">
                  URL Path (Slug)
                </h3>
                <p>
                  In <strong>Custom Pages → Create</strong>, enter a Page Title
                  and set the <strong>URL Path</strong>:
                </p>
                <ul className="space-y-1.5 text-neutral-300">
                  <li>
                    • Root page: type{" "}
                    <code className="text-white bg-white/10 px-2 py-0.5 rounded">
                      merch
                    </code>{" "}
                    →{" "}
                    <span className="text-neutral-400">
                      filipinodragons.org.sg/merch
                    </span>
                  </li>
                  <li>
                    • Nested page: type{" "}
                    <code className="text-white bg-white/10 px-2 py-0.5 rounded">
                      news/race-recap
                    </code>{" "}
                    →{" "}
                    <span className="text-neutral-400">
                      filipinodragons.org.sg/news/race-recap
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-moderniz text-base uppercase text-[#F4C430]">
                  Navbar Visibility
                </h3>
                <p>
                  Turn on <strong>Show in Navbar?</strong> only for main/parent
                  pages you want in the top menu (for example,{" "}
                  <em>Merch</em> or <em>FAQ</em>). Keep it turned{" "}
                  <strong>off</strong> for one-off promo or announcement links
                  you share on Instagram or WhatsApp.
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8">
              <h3 className="font-moderniz text-base uppercase text-white mb-4">
                Available FDS Page Blocks (Add &amp; Drag to Reorder)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-montserrat text-xs">
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <p className="font-bold text-[#F4C430] uppercase tracking-wider mb-1">
                    Rich Text / Article
                  </p>
                  <p className="text-neutral-400">
                    Formatted headings, paragraphs, bullet lists, quotes, and
                    links.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <p className="font-bold text-[#F4C430] uppercase tracking-wider mb-1">
                    Info / Feature Cards
                  </p>
                  <p className="text-neutral-400">
                    2–3 column cards with optional photo, badge tag, and button
                    link.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <p className="font-bold text-[#F4C430] uppercase tracking-wider mb-1">
                    Photo Gallery
                  </p>
                  <p className="text-neutral-400">
                    Responsive photo grid with click-to-zoom lightbox and
                    captions.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <p className="font-bold text-[#F4C430] uppercase tracking-wider mb-1">
                    Gold CTA Banner
                  </p>
                  <p className="text-neutral-400">
                    Signature FDS gold call-to-action bar with up to 2 buttons.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Hiding & Deleting */}
        <section className="space-y-6">
          <div>
            <span className="font-montserrat text-xs font-black uppercase tracking-[0.25em] text-[#F4C430]">
              04 / Cleanup
            </span>
            <h2 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter mt-2">
              Hiding vs. Deleting Content
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-montserrat text-sm">
            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-base uppercase text-[#F4C430]">
                Hide (Keep for Later)
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                Click the <strong>···</strong> button next to{" "}
                <strong>Publish</strong> and choose <strong>Unpublish</strong>.
                It leaves the live site immediately but stays saved as a draft.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-base uppercase text-[#C8102E]">
                Delete Permanently
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                Click the <strong>···</strong> button next to{" "}
                <strong>Publish</strong> and choose <strong>Delete</strong>.
                This removes the item from both Studio and the live site.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 space-y-2">
              <h3 className="font-moderniz text-base uppercase text-white">
                Remove One Photo
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                Inside an Event or Gallery, click the <strong>···</strong> on
                that specific photo tile and select <strong>Remove</strong>,
                then hit <strong>Publish</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Do's & Don'ts */}
        <section className="space-y-8">
          <div>
            <span className="font-montserrat text-xs font-black uppercase tracking-[0.25em] text-[#F4C430]">
              05 / Standards
            </span>
            <h2 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter mt-2">
              Do&apos;s &amp; Don&apos;ts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-montserrat">
            {/* DOs */}
            <div className="p-8 rounded-[2rem] bg-white/[0.04] border-l-4 border-[#F4C430] space-y-5">
              <h3 className="font-moderniz text-2xl uppercase text-[#F4C430]">
                Do&apos;s
              </h3>
              <ul className="space-y-4 text-sm text-neutral-200 leading-relaxed">
                <li>
                  <strong className="text-white block">
                    Keep images under 2 MB (ideally 300 KB – 1.5 MB)
                  </strong>
                  Compress large photos first using{" "}
                  <span className="text-[#F4C430]">squoosh.app</span> or{" "}
                  <span className="text-[#F4C430]">tinypng.com</span> so pages
                  load fast on mobile data.
                </li>
                <li>
                  <strong className="text-white block">
                    Use the right dimensions &amp; formats
                  </strong>
                  Event / Hero photos: <strong>WebP or JPG</strong>, ~1600–2000px
                  wide. ManComm portraits: <strong>WebP or PNG</strong>,
                  ~800–1200px tall. Sponsor logos: <strong>PNG</strong> with
                  transparent background.
                </li>
                <li>
                  <strong className="text-white block">
                    Set the crop / hotspot on portraits
                  </strong>
                  Click the crop icon on uploaded photos and drag the focus
                  circle onto faces so mobile cards don&apos;t clip heads.
                </li>
                <li>
                  <strong className="text-white block">
                    Keep Navbar labels to 1–2 words
                  </strong>
                  Short labels like <em>Merch</em> or <em>FAQ</em> keep the top
                  navigation bar clean on smaller laptops.
                </li>
              </ul>
            </div>

            {/* DON'Ts */}
            <div className="p-8 rounded-[2rem] bg-white/[0.04] border-l-4 border-[#C8102E] space-y-5">
              <h3 className="font-moderniz text-2xl uppercase text-[#C8102E]">
                Don&apos;ts
              </h3>
              <ul className="space-y-4 text-sm text-neutral-200 leading-relaxed">
                <li>
                  <strong className="text-white block">
                    Don&apos;t upload raw 5–15 MB camera or iPhone ProRAW files
                  </strong>
                  Huge files slow down uploads and waste Sanity bandwidth.
                  Always resize/compress photos above <strong>3 MB</strong>{" "}
                  before uploading.
                </li>
                <li>
                  <strong className="text-white block">
                    Don&apos;t upload PDFs over 10 MB
                  </strong>
                  For IBM Rules &amp; Regs, export a web-optimized PDF so
                  paddlers can open it quickly on mobile.
                </li>
                <li>
                  <strong className="text-white block">
                    Don&apos;t use reserved URL slugs for Custom Pages
                  </strong>
                  Never name a slug{" "}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded">
                    about
                  </code>
                  ,{" "}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded">ibm</code>
                  ,{" "}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded">
                    contact
                  </code>
                  ,{" "}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded">
                    studio
                  </code>
                  ,{" "}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded">
                    maintenance
                  </code>
                  , or{" "}
                  <code className="bg-white/10 px-1.5 py-0.5 rounded">api</code>
                  —and avoid spaces or uppercase letters in slugs.
                </li>
                <li>
                  <strong className="text-white block">
                    Don&apos;t publish half-finished pages
                  </strong>
                  Leave unfinished work as a Draft (or click{" "}
                  <strong>Unpublish</strong>) until photos and text are ready.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-montserrat text-xs text-neutral-400">
          <p>Filipino Dragons (Singapore) — Internal CMS Guide</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-[#F4C430] transition-colors">
              Back to Website
            </Link>
            <Link
              href="/studio"
              className="text-[#F4C430] font-bold hover:text-white transition-colors"
            >
              Open Sanity Studio →
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
