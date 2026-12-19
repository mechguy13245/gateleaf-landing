export const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "team@helion.agency";
export const accessLink =
  "mailto:" +
  email +
  "?subject=" +
  encodeURIComponent("Gateleaf early access") +
  "&body=" +
  encodeURIComponent("Hello Helion,\n\nPlease let me know when I can try Gateleaf.\n\nThank you!");
