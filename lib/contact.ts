/**
 * Official contact details and social profiles — one source of truth, so a
 * change here updates the CTA, the contact page and the footer together.
 */

export const SITE_URL = "https://kodelocktech.com";

export const CONTACT_EMAIL = "hello@kodelocktechnologies.com";
export const CAREERS_EMAIL = "careers@kodelocktechnologies.com";

export const ADDRESS = {
  line1: "1040 Waverly Ave",
  line2: "Holtsville, New York 11742, US",
  /** Opens the address in the visitor's default maps app. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("1040 Waverly Ave, Holtsville, NY 11742"),
} as const;

/** Public profile URLs — the company LinkedIn uses the public page, not the
 *  /admin/dashboard/ view, which only works for logged-in page admins. */
export const SOCIALS = {
  linkedin: "https://www.linkedin.com/company/109593189/",
  instagram: "https://www.instagram.com/kodelock.technologies/",
  youtube: "https://youtube.com/@kodelocktechnologies",
} as const;
