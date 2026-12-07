/**
 * Client-confirmed public contact details.
 *
 * These are published on the website, so they live in the repository: the site shows them even when a
 * hosting environment has no NEXT_PUBLIC_* variables configured. A non-empty environment variable still
 * overrides the matching value here.
 *
 * Do not add anything the business has not confirmed (for example working hours).
 */
export const VERIFIED_CONTACT = {
  /** First-preference contact number. */
  phone: "+916300473113",
  phoneDisplay: "+91 6300473113",
  whatsapp: "916300473113",
  /** Alternate number, always listed after the primary one. */
  phoneSecondary: "+916300985787",
  phoneSecondaryDisplay: "+91 6300985787",
  whatsappSecondary: "916300985787",
  email: "n.vikram1086@gmail.com",
  address: {
    doorNumber: "24-38/T/2, Madhura Enclave",
    street: "Sri Sai Colony",
    locality: "Alwal",
    city: "Secunderabad",
    state: "Telangana",
    postcode: "500010",
  },
  mapsUrl: "https://maps.app.goo.gl/BK8QAvhfKH7S4QW7A?g_st=awb",
} as const;
