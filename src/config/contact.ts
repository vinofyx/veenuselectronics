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
    doorNumber: "Door number 8-08-007",
    street: "Doventon Road",
    locality: "Bollaram",
    city: "Hyderabad",
    state: "Telangana",
    postcode: "500010",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Door+number+8-08-007%2C+Doventon+Road%2C+Bollaram%2C+PIN+500010%2C+India",
} as const;
