export type ServiceArea = { id: string; area_name: string };

/** Client-confirmed service localities, in the order supplied. Add only localities the business confirms. */
const AREA_NAMES = [
  "Secunderabad",
  "Karkhana",
  "Tirumalagiri",
  "Alwal",
  "Suchitra",
  "Kompally",
  "Bowenpally",
  "ECIL",
  "Yapral",
  "Sainikpuri",
  "Kapra",
  "Saket",
  "Dammaiguda",
  "Balaji Nagar",
  "Kowkoor",
];

export const STATIC_SERVICE_AREAS: ServiceArea[] = AREA_NAMES.map((area_name) => ({
  id: area_name.toLowerCase().replace(/\s+/g, "-"),
  area_name,
}));
