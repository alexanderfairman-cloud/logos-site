// Not decided yet (The Logos Experience brief, 9 December 2026, "Items to confirm before launch").
// Each value is null until it is decided. While null, the page shows a clearly marked
// placeholder box in its place. Set the value here and the placeholder disappears.
export const EXPERIENCE_PLACEHOLDERS = {
  // Calendly or Cal.com embed URL for the founders' booking calendar.
  // It must redirect to /experience/confirmed after a successful booking.
  bookingEmbedUrl: null as string | null,
  // Complimentary assessment access or registration link, used by the confirmation page.
  assessmentUrl: null as string | null,
  // Photograph of both founders, path under /public.
  foundersPhoto: null as string | null,
  // Short welcome video from the founders (embed URL).
  foundersVideoUrl: null as string | null,
  // Founder names shown under the letter's sign-off.
  founderNames: null as string | null,
  // Debrief length, for example "60 minutes".
  debriefDuration: null as string | null,
}
