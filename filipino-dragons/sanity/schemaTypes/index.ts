import type { SchemaTypeDefinition } from "sanity";
import { eventType } from "./eventType";
import { teamMemberType } from "./teamMemberType";
import { testimonialType } from "./testimonialType";
import { coachType } from "./coachType";
import { sponsorType } from "./sponsorType";
import { trainingSessionType } from "./trainingSessionType";
import { siteSettingsType } from "./siteSettingsType";
import { pageType } from "./pageType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    pageType,
    eventType,
    teamMemberType,
    testimonialType,
    coachType,
    sponsorType,
    trainingSessionType,
    siteSettingsType,
  ],
};
