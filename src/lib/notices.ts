// A notice shown at the top of every panelist page until they close it. Edit
// the text here, or set PANELIST_NOTICE to null to take it down. Give a new
// notice a new id so it shows again for panelists who closed the old one.
export const PANELIST_NOTICE: { id: string; title: string; body: string } | null = null;

// Remembers, per browser, which notice was closed.
export const NOTICE_COOKIE = "eb_notice_dismissed";
