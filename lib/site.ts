// Central content + curated imagery for the ATE Fire Protection demo.
// Images are stable Unsplash CDN URLs. Every <ImageWithFallback> degrades to a
// styled panel if a URL ever changes, so a broken image can never reach a client.

const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  heroSteel: U("1504307651254-35680f356dfd"), // steel-frame structure under construction
  fabrication: U("1531834685032-c34bf0d84c77", 1200), // welder, sparks — manufacturing
  projectSite: U("1503387762-592deb58ef4e", 1000), // active construction site
  projectTower: U("1541888946425-d81bb19240f5", 1000), // commercial glazed building
  projectPlant: U("1581094794329-c8112a89af12", 1000), // industrial services / plant room
  projectFacade: U("1486406146926-c627a92ad1ab", 1000), // modern commercial facade
};

export const phone = "01206 000 000"; // [A] placeholder — swap for ATE's real line
export const email = "survey@atefireprotection.co.uk"; // [A] placeholder

export const serviceAreas = [
  "Colchester",
  "Chelmsford",
  "Ipswich",
  "Southend",
  "Basildon",
  "Braintree",
  "Cambridge",
  "London & M25",
  "East Anglia",
  "Nationwide on framework",
];
