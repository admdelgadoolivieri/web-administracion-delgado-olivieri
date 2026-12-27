/* Clicks reported to Google Analytics 4. The tag is in index.html; if a blocker
   removes it, gtag does not exist and the button must keep working. */
export const track = (event, ubicacion) => window.gtag?.("event", event, { ubicacion });
