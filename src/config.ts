/**
 * Site configuration.
 * NOTE: No confirmed LinkedIn URL was present in the project configuration.
 * Paste the confirmed profile URL below and every LinkedIn button activates
 * automatically. Nothing is invented or linked to a guessed profile.
 */
export const SITE = {
  github: 'https://github.com/Shourya-Sinha',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/<confirmed-handle>'
  location: 'Bihar, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST · UTC+5:30',
  brand: 'SHOURYA',
  brandSuffix: '.DEV',
  fullName: 'Kumar Indrajeet',
} as const;

export const hasLinkedIn = SITE.linkedin.length > 0;
