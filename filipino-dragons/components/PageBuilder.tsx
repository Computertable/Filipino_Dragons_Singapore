"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortableText, type PortableTextBlock } from "next-sanity";
import { ArrowRight, X } from "lucide-react";
import Navbar, { type NavLinkItem } from "@/components/Navbar";
import Footer from "@/components/Footer";

export interface PageCard {
  _key: string;
  tag?: string;
  title: string;
  description?: string;
  image?: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface PageGalleryImage {
  _key: string;
  url: string;
  caption?: string;
}

export interface PageSection {
  _key: string;
  _type:
    | "richTextSection"
    | "cardsSection"
    | "gallerySection"
    | "ctaSection";
  heading?: string;
  eyebrow?: string;
  body?: PortableTextBlock[];
  description?: string;
  primaryLabel?: string;
  primaryUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  cards?: PageCard[];
  images?: PageGalleryImage[];
}

export interface CustomPageData {
  title: string;
  slug: string;
  heroEyebrow?: string;
  heroHighlight?: string;
  heroSubtitle?: string;
  heroImage?: string;
  sections?: PageSection[];
}

export default function PageBuilder({
  page,
  navLinks,
}: {
  page: CustomPageData;
  navLinks?: NavLinkItem[];
}) {
  const [lightboxImage, setLightboxImage] = useState<PageGalleryImage | null>(
    null
  );

  return (
    <>
      <Navbar extraLinks={navLinks} />
      <main className="bg-black min-h-screen text-white overflow-x-hidden">
        {/* --- HERO HEADER --- */}
        <section className="relative pt-40 pb-20 px-6 overflow-hidden border-b border-white/10">
          {page.heroImage && (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center opacity-35"
                style={{ backgroundImage: `url('${page.heroImage}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
            </>
          )}

          <div className="relative z-10 max-w-7xl mx-auto">
            {page.heroEyebrow && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-montserrat text-xs font-black text-(--brand-gold) tracking-[0.3em] uppercase mb-4 block"
              >
                {page.heroEyebrow}
              </motion.span>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-moderniz text-5xl md:text-8xl uppercase tracking-tighter leading-[0.9] text-white"
            >
              {page.title}
              {page.heroHighlight && (
                <>
                  <br />
                  <span className="text-transparent drop-shadow-md [-webkit-text-stroke:1px_#F4C430] md:[-webkit-text-stroke:2px_#F4C430]">
                    {page.heroHighlight}
                  </span>
                </>
              )}
            </motion.h1>

            {page.heroSubtitle && (
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="font-montserrat text-neutral-300 text-base md:text-xl max-w-2xl mt-6 leading-relaxed"
              >
                {page.heroSubtitle}
              </motion.p>
            )}
          </div>
        </section>

        {/* --- DYNAMIC SECTIONS --- */}
        <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
          {(page.sections || []).map((section) => {
            if (section._type === "richTextSection") {
              return (
                <motion.section
                  key={section._key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-8 md:p-14 rounded-[2.5rem] bg-white/5 border border-white/10"
                >
                  {section.heading && (
                    <h2 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter text-(--brand-gold) mb-8">
                      {section.heading}
                    </h2>
                  )}
                  <div className="font-montserrat text-neutral-200 leading-relaxed space-y-5 text-base md:text-lg max-w-4xl">
                    {section.body && (
                      <PortableText
                        value={section.body}
                        components={{
                          block: {
                            h2: ({ children }) => (
                              <h2 className="font-moderniz text-2xl md:text-3xl uppercase text-white pt-4">
                                {children}
                              </h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className="font-moderniz text-xl uppercase text-(--brand-gold) pt-2">
                                {children}
                              </h3>
                            ),
                            blockquote: ({ children }) => (
                              <blockquote className="border-l-4 border-(--brand-gold) pl-6 italic text-white/90 my-6">
                                {children}
                              </blockquote>
                            ),
                          },
                          list: {
                            bullet: ({ children }) => (
                              <ul className="list-disc pl-6 space-y-2 text-neutral-300">
                                {children}
                              </ul>
                            ),
                            number: ({ children }) => (
                              <ol className="list-decimal pl-6 space-y-2 text-neutral-300">
                                {children}
                              </ol>
                            ),
                          },
                          marks: {
                            link: ({ children, value }) => (
                              <a
                                href={value?.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-(--brand-gold) underline hover:text-white transition-colors"
                              >
                                {children}
                              </a>
                            ),
                          },
                        }}
                      />
                    )}
                  </div>
                </motion.section>
              );
            }

            if (section._type === "cardsSection") {
              return (
                <section key={section._key}>
                  {(section.eyebrow || section.heading) && (
                    <div className="mb-12">
                      {section.eyebrow && (
                        <span className="font-montserrat text-xs font-black text-(--brand-gold) tracking-[0.3em] uppercase mb-2 block">
                          {section.eyebrow}
                        </span>
                      )}
                      {section.heading && (
                        <h2 className="font-moderniz text-3xl md:text-5xl uppercase tracking-tighter text-white">
                          {section.heading}
                        </h2>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(section.cards || []).map((card, i) => (
                      <motion.div
                        key={card._key || i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="group rounded-[2rem] bg-white/5 border border-white/10 overflow-hidden flex flex-col justify-between hover:border-(--brand-gold)/50 transition-colors"
                      >
                        {card.image && (
                          <div className="relative h-60 overflow-hidden bg-neutral-900">
                            <img
                              src={card.image}
                              alt={card.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="p-8 flex-1 flex flex-col justify-between">
                          <div>
                            {card.tag && (
                              <span className="inline-block font-montserrat text-[10px] font-black uppercase tracking-[0.2em] text-(--brand-gold) mb-3">
                                {card.tag}
                              </span>
                            )}
                            <h3 className="font-moderniz text-2xl uppercase tracking-tight text-white mb-3">
                              {card.title}
                            </h3>
                            {card.description && (
                              <p className="font-montserrat text-sm text-neutral-300 leading-relaxed">
                                {card.description}
                              </p>
                            )}
                          </div>

                          {card.linkUrl && (
                            <a
                              href={card.linkUrl}
                              target={
                                card.linkUrl.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                card.linkUrl.startsWith("http")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="mt-6 inline-flex items-center gap-2 font-montserrat text-xs font-black uppercase tracking-widest text-(--brand-gold) hover:text-white transition-colors"
                            >
                              {card.linkLabel || "Learn More"}{" "}
                              <ArrowRight size={14} />
                            </a>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              );
            }

            if (section._type === "gallerySection") {
              return (
                <section key={section._key}>
                  {section.heading && (
                    <h2 className="font-moderniz text-3xl md:text-5xl uppercase tracking-tighter text-white mb-10">
                      {section.heading}
                    </h2>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(section.images || []).map((img, i) => (
                      <motion.button
                        type="button"
                        key={img._key || i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        onClick={() => setLightboxImage(img)}
                        className="group relative aspect-[4/3] rounded-[1.5rem] overflow-hidden border border-white/10 text-left cursor-pointer"
                      >
                        <img
                          src={img.url}
                          alt={img.caption || page.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {img.caption && (
                          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                            <p className="font-montserrat text-xs text-white">
                              {img.caption}
                            </p>
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </section>
              );
            }

            if (section._type === "ctaSection") {
              return (
                <motion.section
                  key={section._key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-(--brand-gold) rounded-[3rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-black"
                >
                  <div>
                    <h3 className="font-moderniz text-2xl md:text-4xl uppercase tracking-tighter mb-2">
                      {section.heading}
                    </h3>
                    {section.description && (
                      <p className="font-montserrat text-sm md:text-base font-medium opacity-85 max-w-xl">
                        {section.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    {section.secondaryUrl && section.secondaryLabel && (
                      <a
                        href={section.secondaryUrl}
                        target={
                          section.secondaryUrl.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          section.secondaryUrl.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="flex items-center justify-center gap-2 bg-(--brand-black) text-white px-8 py-4 rounded-full font-montserrat font-black uppercase tracking-widest text-xs hover:bg-neutral-800 transition-colors"
                      >
                        {section.secondaryLabel}
                      </a>
                    )}
                    {section.primaryUrl && section.primaryLabel && (
                      <a
                        href={section.primaryUrl}
                        target={
                          section.primaryUrl.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          section.primaryUrl.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-montserrat font-black uppercase tracking-widest text-xs hover:bg-neutral-100 transition-colors shadow-lg shadow-black/10"
                      >
                        {section.primaryLabel} <ArrowRight size={16} />
                      </a>
                    )}
                  </div>
                </motion.section>
              );
            }

            return null;
          })}
        </div>

        {/* --- LIGHTBOX --- */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full"
              >
                <X size={24} />
              </button>
              <div
                onClick={(e) => e.stopPropagation()}
                className="max-w-5xl max-h-[85vh] flex flex-col items-center"
              >
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.caption || page.title}
                  className="max-h-[80vh] w-auto rounded-2xl object-contain"
                />
                {lightboxImage.caption && (
                  <p className="font-montserrat text-sm text-neutral-300 mt-4">
                    {lightboxImage.caption}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
      </main>
    </>
  );
}
