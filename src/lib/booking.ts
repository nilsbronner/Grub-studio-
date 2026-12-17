/**
 * Single source of truth for the booking link (Google Calendar
 * appointment schedule, replacing Calendly). Update the URL here only —
 * every page and the chatbot read it from this one constant. The link
 * takes no query parameters (no ?month=, ?utm_*, ?hide_*...): Google
 * ignores/rejects them, so never append any.
 */
export const BOOKING_URL = "https://calendar.app.google/evpP1socA6eHpkP3A";
