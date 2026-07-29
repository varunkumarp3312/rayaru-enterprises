/**
 * Site-wide settings.
 *
 * Edit this one file to change contact details across the site — nothing here
 * is secret, so never put API keys or passwords in it (it ships to the browser).
 */
window.SITE_CONFIG = {
  name: "RAYARU ENTERPRISES",
  email: "rayaruenterprises124@gmail.com ",
  phone: "+91 84310 45368",
  address: "Smt.Vasanthamma # 779 laggere Rajgopalnagar peenya 2nd stage banglore 560058",

  /* Digits only, with country code — used to build https://wa.me/ links */
  whatsapp: "918431045368",

  /**
   * Where the contact form POSTs.
   *
   * Leave empty and the form shows a "not configured" message instead of
   * silently failing. Options: a Formspree/Web3Forms URL, or your own endpoint.
   * See README.md → "Connecting the contact form".
   */
  formEndpoint: ""
};
