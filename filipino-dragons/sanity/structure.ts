import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("FDS Content Manager")
    .items([
      S.documentTypeListItem("page").title("Custom Pages"),
      S.divider(),
      S.documentTypeListItem("event").title("Events & Photo Galleries"),
      S.documentTypeListItem("trainingSession").title("Training Schedule"),
      S.divider(),
      S.documentTypeListItem("teamMember").title("ManComm / Team Members"),
      S.documentTypeListItem("coach").title("Coach Profile"),
      S.documentTypeListItem("testimonial").title("Member Testimonials"),
      S.divider(),
      S.documentTypeListItem("sponsor").title("Sponsors, Partners & Affiliations"),
      S.divider(),
      S.listItem()
        .title("Site Settings & IBM Event")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Site Settings & IBM Event")
        ),
    ]);
