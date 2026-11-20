const posterModules = import.meta.glob("../assets/posters/*.webp", {
  eager: true,
  import: "default",
});

const coverModules = import.meta.glob("../assets/offer-covers/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

function indexAssets(modules) {
  return Object.fromEntries(
    Object.entries(modules).map(([path, asset]) => {
      const match = path.match(/\/(\d+)\.[^.]+$/);
      return [Number(match?.[1]), asset];
    })
  );
}

const posters = indexAssets(posterModules);
const covers = indexAssets(coverModules);

const offer = (id, details) => ({
  id,
  cover: covers[id],
  poster: posters[id],
  posterAlt: `${details.title} package poster with rates, inclusions, and itinerary`,
  ...details,
  groups: [details.group, ...(details.relatedGroups ?? [])],
});

export const offerFilters = [
  { id: "all", label: "All offers" },
  { id: "bataan", label: "Bataan & Corregidor" },
  { id: "philippines", label: "Philippine getaways" },
  { id: "educational", label: "Educational tours" },
];

export const services = [
  offer(1, {
    title: "Discover Bataan: Top Destinations",
    group: "bataan",
    category: "Multi-day circuit",
    location: "Bataan",
    duration: "3 days, 2 nights",
    price: "From PHP 7,950",
    rateNote: "Minimum 10 guests",
    description:
      "A premium Bataan circuit with resort stays and combinations of Las Casas, Camaya Coast, Corregidor, Mount Samat, heritage stops, and transfers.",
    tags: ["Resort stay", "Heritage", "Transfers"],
  }),
  offer(2, {
    title: "Bataan Top Destinations: Own Car",
    group: "bataan",
    category: "Self-drive circuit",
    location: "Bataan",
    duration: "3 days, 2 nights",
    price: "From PHP 6,450",
    rateNote: "Minimum 10 guests",
    description:
      "A flexible Bataan itinerary for guests traveling by private vehicle, with resort options, guided experiences, and breakfast.",
    tags: ["Own car", "Resort stay", "Guide"],
  }),
  offer(3, {
    title: "Philippines Top Destinations",
    group: "philippines",
    relatedGroups: ["bataan"],
    category: "Package overview",
    location: "Multiple destinations",
    duration: "Day and multi-day tours",
    price: "From PHP 2,599",
    description:
      "Compare selected packages for Bataan, Corregidor, Tagaytay and MOA, Baguio, Boracay, and Coron on one poster.",
    tags: ["Best sellers", "Multiple destinations"],
  }),
  offer(4, {
    title: "Corregidor Historical Day Tour",
    group: "bataan",
    category: "Heritage day tour",
    location: "Corregidor Island",
    duration: "Day tour",
    price: "From PHP 2,599",
    rateNote: "Starting rate for 16+ guests",
    description:
      "A guided Corregidor historical tour with round-trip boat ride from Mariveles, island transport, entrance fees, and lunch.",
    tags: ["Boat transfer", "Guide", "Lunch"],
  }),
  offer(5, {
    title: "Mount Samat & Corregidor",
    group: "bataan",
    category: "Heritage day tour",
    location: "Bataan & Corregidor",
    duration: "Day tour",
    price: "From PHP 3,999",
    rateNote: "Starting rate for 13–16 guests",
    description:
      "A full heritage route combining Corregidor, Mount Samat, Balanga landmarks, van transfers, and guided touring.",
    tags: ["Van transfer", "Guide", "Lunch"],
  }),
  offer(6, {
    title: "Corregidor Tour & Overnight Camping",
    group: "bataan",
    category: "Camping experience",
    location: "Corregidor Island",
    duration: "2 days, 1 night",
    price: "From PHP 3,299",
    rateNote: "Starting rate for 30+ guests",
    description:
      "A historical island tour followed by an overnight camping experience at South Beach, with boat transfers and a guide.",
    tags: ["Camping", "Boat transfer", "Guide"],
  }),
  offer(7, {
    title: "Mariveles Tourism Circuit",
    group: "bataan",
    category: "Local circuit",
    location: "Mariveles, Bataan",
    duration: "Day and multi-day tours",
    price: "From PHP 2,450",
    rateNote: "Minimum 10 guests",
    description:
      "Explore Mariveles, Five Fingers, Camaya Coast, Mount Samat, Corregidor, and nearby heritage destinations through three package levels.",
    tags: ["Mariveles", "Coast", "Heritage"],
  }),
  offer(8, {
    title: "Las Casas Day Tour with Van",
    group: "bataan",
    category: "Heritage day tour",
    location: "Bagac, Bataan",
    duration: "Day tour",
    price: "From PHP 4,199",
    rateNote: "Weekday rate for 12+ guests",
    description:
      "A Las Casas Filipinas de Acuzar experience with Manila-Bataan transfers, guided walking tour, river cruise, lunch, and beach access.",
    tags: ["Van transfer", "Lunch", "Heritage"],
  }),
  offer(9, {
    title: "BNPP & Mount Samat",
    group: "bataan",
    relatedGroups: ["educational"],
    category: "Educational heritage",
    location: "Morong & Pilar, Bataan",
    duration: "Day tour",
    price: "From PHP 2,499",
    rateNote: "Starting rate for 30+ guests",
    description:
      "An educational route through the Bataan Nuclear Power Plant, Mount Samat, WWII Museum, and selected Balanga heritage stops.",
    tags: ["Educational", "Guide", "Mount Samat"],
  }),
  offer(10, {
    title: "Camaya, Five Fingers & Laki Beach",
    group: "bataan",
    category: "Beach escape",
    location: "Mariveles, Bataan",
    duration: "2 days, 1 night",
    price: "From PHP 2,499",
    rateNote: "Starting rate for 12 guests",
    description:
      "A four-in-one coastal getaway with Five Fingers island hopping, Laki Beach, Camaya Coast access, and guesthouse accommodation.",
    tags: ["Own car", "Guesthouse", "Island hopping"],
  }),
  offer(11, {
    title: "Five Fingers & Laki Beach Day Tour",
    group: "bataan",
    category: "Island hopping",
    location: "Mariveles, Bataan",
    duration: "Day tour",
    price: "From PHP 850",
    rateNote: "Starting rate for 14+ guests",
    description:
      "A day of island hopping, swimming, caving, snorkeling, and coastal exploration around Five Fingers and Laki Beach.",
    tags: ["Boat tour", "Beach", "Adventure"],
  }),
  offer(12, {
    title: "Five Fingers & Laki Beach Camping",
    group: "bataan",
    category: "Camping experience",
    location: "Mariveles, Bataan",
    duration: "2 days, 1 night",
    price: "From PHP 999",
    rateNote: "Starting rate for 20+ guests",
    description:
      "An overnight coastal camping package with island hopping, Laki Beach leisure time, and essential tour fees included.",
    tags: ["Camping", "Boat tour", "Beach"],
  }),
  offer(13, {
    title: "Five Fingers with Resort Stay",
    group: "bataan",
    category: "Beach escape",
    location: "Mariveles, Bataan",
    duration: "2 days, 1 night",
    price: "From PHP 1,699",
    rateNote: "Starting rate for 14+ guests",
    description:
      "Pair Five Fingers and Laki Beach with a guesthouse or resort stay, including island hopping and optional breakfast.",
    tags: ["Resort stay", "Island hopping", "Beach"],
  }),
  offer(14, {
    title: "Playa La Caleta Overnight",
    group: "bataan",
    category: "Island resort",
    location: "Bagac, Bataan",
    duration: "2 days, 1 night",
    price: "From PHP 2,499",
    rateNote: "Starting rate for 12 guests",
    description:
      "A private boat transfer, island hopping route, breakfast, pool and beach access, and overnight gazebo stay at Playa La Caleta.",
    tags: ["Resort stay", "Island hopping", "Breakfast"],
  }),
  offer(15, {
    title: "Baguio Exclusive",
    group: "philippines",
    category: "Highland getaway",
    location: "Baguio City",
    duration: "Day tour to 3 days",
    price: "From PHP 1,799",
    rateNote: "Minimum 12 guests",
    description:
      "Choose a curated Baguio day tour or a hotel package with breakfast, private transportation, and a dedicated coordinator.",
    tags: ["Private transport", "Hotel", "City tour"],
  }),
  offer(16, {
    title: "Coron Island Escape",
    group: "philippines",
    category: "Island getaway",
    location: "Coron, Palawan",
    duration: "3 to 4 days",
    price: "From PHP 7,500",
    description:
      "A Coron resort package with daily breakfast, city transfers, airport transfers, and one- or two-day island hopping options.",
    tags: ["Resort stay", "Island hopping", "Transfers"],
  }),
  offer(17, {
    title: "Boracay Beach Escape",
    group: "philippines",
    category: "Island getaway",
    location: "Boracay, Aklan",
    duration: "3 to 4 days",
    price: "From PHP 7,500",
    description:
      "A Boracay stay with daily breakfast, Caticlan land-and-sea transfers, pool access, and White Beach or Diniwid accommodation options.",
    tags: ["Resort stay", "Transfers"],
  }),
  offer(18, {
    title: "Tagaytay Curated Tour",
    group: "philippines",
    category: "Highland getaway",
    location: "Tagaytay, Cavite",
    duration: "Day tour to 3 days",
    price: "From PHP 2,850",
    rateNote: "Minimum 12 guests",
    description:
      "A private Tagaytay itinerary with hotel options, breakfast, transportation, dining experiences, and scenic stops.",
    tags: ["Private transport", "Hotel"],
  }),
  offer(19, {
    title: "La Jolla Bataan Resort",
    group: "bataan",
    category: "Resort escape",
    location: "Bagac, Bataan",
    duration: "2 days, 1 night",
    price: "From PHP 4,750",
    rateNote: "Starting rate for 12+ guests",
    description:
      "A family resort stay with breakfast, pool and beach use, shuttle service, Manila-Bataan transfers, and an optional Mount Samat side trip.",
    tags: ["Resort stay", "Transfers"],
  }),
  offer(20, {
    title: "World War II Bataan Tour",
    group: "bataan",
    category: "Historical day tour",
    location: "Bataan",
    duration: "Day tour",
    price: "PHP 2,599",
    rateNote: "Minimum 14 guests",
    description:
      "An exclusive WWII route covering Mount Samat, Mariveles landmarks, museums, memorials, and selected heritage sites.",
    tags: ["History", "Transfers"],
  }),
  offer(21, {
    title: "WWII Bataan & Corregidor",
    group: "bataan",
    category: "Historical day tour",
    location: "Bataan & Corregidor",
    duration: "Day tour",
    price: "PHP 4,500",
    rateNote: "Minimum 14 guests",
    description:
      "A combined Bataan and Corregidor heritage tour with Mount Samat, memorial sites, transfers, guided stops, and lunch.",
    tags: ["History", "Lunch"],
  }),
  offer(22, {
    title: "WWII & BNPP Bataan Tour",
    group: "bataan",
    relatedGroups: ["educational"],
    category: "Educational heritage",
    location: "Bataan",
    duration: "Day tour",
    price: "PHP 2,599",
    rateNote: "Minimum 14 guests",
    description:
      "A Bataan educational circuit combining WWII landmarks, Mount Samat, the Bataan Nuclear Power Plant, and heritage stops.",
    tags: ["Educational", "Transfers"],
  }),
  offer(23, {
    title: "Luxury in Bataan",
    group: "bataan",
    category: "Premium day tour",
    location: "Bataan",
    duration: "Day tour",
    price: "From PHP 2,999",
    rateNote: "Minimum 12 guests",
    description:
      "Choose a premium day at La Jolla, Las Casas, or Rancho Bernardo with private transfers and curated inclusions.",
    tags: ["Premium", "Private transfer"],
  }),
  offer(24, {
    title: "PAGASA Educational Tour",
    group: "educational",
    category: "School group tour",
    location: "Manila",
    duration: "6 to 8 hours",
    price: "PHP 950",
    rateNote: "Published rate for 200 guests",
    description:
      "A large-group learning trip covering Intramuros, the PAGASA Planetarium and weather facilities, and the National Museum.",
    tags: ["Educational", "Bus transfer"],
  }),
  offer(25, {
    title: "Intramuros Historical Tour",
    group: "educational",
    category: "Heritage walking tour",
    location: "Intramuros, Manila",
    duration: "Approximately 3 hours",
    price: "From PHP 950",
    rateNote: "Starting rate for 20 guests",
    description:
      "A guided Intramuros route through Fort Santiago, Plaza Roma, Manila Cathedral, San Agustin Church, Casa Manila, and more.",
    tags: ["Educational", "Heritage"],
  }),
];

export const trustPoints = [
  {
    title: "Custom trip planning",
    text: "Itineraries can be shaped around your destination, schedule, group size, and travel purpose.",
    icon: "route",
  },
  {
    title: "Transport coordination",
    text: "Private vans, airport transfers, boat transfers, and pickup arrangements can be coordinated with your tour.",
    icon: "bus",
  },
  {
    title: "Stays and experiences",
    text: "Hotel, resort, guesthouse, heritage, beach, and island-hopping options in one coordinated plan.",
    icon: "hotel",
  },
  {
    title: "Group-ready assistance",
    text: "Practical support for families, companies, schools, and organized groups before and during the trip.",
    icon: "users",
  },
];
