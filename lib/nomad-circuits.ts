import type { Tour } from "./tours";

export const nomadCircuits: Tour[] = [
  {
    id: "road-marrakech-marrakech-2-telouet",
    category: "atlas",
    title: "2-day loop from Marrakech through Telouet",
    tagline: "Passes Telouet",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/ouarzazate/telouet.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Telouet · Aït Benhaddou · Ouarzazate", description: "The road leaves Marrakech, passes High Atlas, Telouet, Aït Benhaddou, and reaches Ouarzazate.", metric: "About 200 km", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
    { day: 2, title: "Ouarzazate · High Atlas · Marrakech", description: "The road leaves Ouarzazate, passes High Atlas, and reaches Marrakech.", metric: "About 200 km", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-2-merzouga",
    category: "saharan",
    title: "2-day loop from Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Ouarzazate · Anti-Atlas · Agdz · Merzouga", description: "The road leaves Marrakech, passes High Atlas, Ouarzazate, Anti-Atlas, Agdz, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga · Erfoud · Tinghir · Dadès · Valley of Roses · Marrakech", description: "The road leaves Merzouga, passes Erfoud, Tinghir, Dadès, Valley of Roses, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-2-merzouga",
    category: "kingdom",
    title: "2-day road from Marrakech to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Anti-Atlas · Draa Valley · Nkob · Merzouga", description: "The road leaves Marrakech, passes High Atlas, Anti-Atlas, Draa Valley, Nkob, and reaches Merzouga.", metric: "About 560 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga · Erfoud · Midelt · Middle Atlas · Michlifen · Fes", description: "The road leaves Merzouga, passes Erfoud, Midelt, Middle Atlas, Michlifen, and reaches Fes.", metric: "About 560 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-2-zagora",
    category: "saharan",
    title: "2-day loop from Marrakech through Zagora",
    tagline: "Passes Zagora",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/zagora/draa-valley-oases-3.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Ounila · Aït Benhaddou · Zagora", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Ounila, Aït Benhaddou, and reaches Zagora.", metric: "About 350 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Zagora · Draa Valley · Ouarzazate · High Atlas · Marrakech", description: "The road leaves Zagora, passes Draa Valley, Ouarzazate, High Atlas, and reaches Marrakech.", metric: "About 335 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-3-zagora",
    category: "saharan",
    title: "3-day loop from Marrakech through Zagora, Merzouga",
    tagline: "Passes Zagora, Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Alnif · Tazarine · Zagora", description: "The road leaves Dadès, passes Tinghir, Todra, Alnif, Tazarine, and reaches Zagora.", metric: "About 295 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Zagora · Draa Valley · Ouarzazate · High Atlas · Marrakech", description: "The road leaves Zagora, passes Draa Valley, Ouarzazate, High Atlas, and reaches Marrakech.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-3-merzouga",
    category: "kingdom",
    title: "3-day road from Marrakech to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Ouarzazate · Dadès", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Ouarzazate, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Azrou · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Azrou, and reaches Fes.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-agadir-3-high-atlas",
    category: "saharan",
    title: "3-day road from Marrakech to Agadir through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Agadir", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Agadir.", metric: "About 650 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-errachidia-3-merzouga",
    category: "saharan",
    title: "3-day road from Marrakech to Errachidia through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Rissani · Erfoud · Errachidia", description: "The road leaves Merzouga, passes Mifis, Khamlia, Rissani, Erfoud, and reaches Errachidia.", metric: "About 155 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-3-erg-chegaga",
    category: "saharan",
    title: "3-day loop from Marrakech through Erg Chegaga",
    tagline: "Passes Erg Chegaga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Anti-Atlas · Zagora", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Anti-Atlas, and reaches Zagora.", metric: "About 350 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Zagora · Tamegroute · Tinfou · M'Hamid · Erg Chegaga", description: "The road leaves Zagora, passes Tamegroute, Tinfou, M'Hamid, and reaches Erg Chegaga.", metric: "About 180 km", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" },
    { day: 3, title: "Erg Chegaga · Lake Iriki · Foum Zguid · Taznakht · High Atlas · Marrakech", description: "The road leaves Erg Chegaga, passes Lake Iriki, Foum Zguid, Taznakht, High Atlas, and reaches Marrakech.", metric: "About 420 km", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-3-high-atlas",
    category: "saharan",
    title: "3-day loop from Marrakech through High Atlas, Anti-Atlas, Draa Valley",
    tagline: "Passes High Atlas, Anti-Atlas, Draa Valley",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Anti-Atlas · Draa Valley · Nkob · Merzouga", description: "The road leaves Marrakech, passes High Atlas, Anti-Atlas, Draa Valley, Nkob, and reaches Merzouga.", metric: "About 560 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-3-merzouga",
    category: "saharan",
    title: "3-day loop from Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Marrakech", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Marrakech.", metric: "About 575 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-4-merzouga",
    category: "saharan",
    title: "4-day loop from Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Merzouga, passes Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 230 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 4, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-4-merzouga-13",
    category: "saharan",
    title: "4-day loop from Marrakech through Merzouga via High Atlas",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou", description: "The road leaves Marrakech, passes High Atlas, and reaches Aït Benhaddou.", metric: "About 170 km", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
    { day: 2, title: "Aït Benhaddou · Ouarzazate · Skoura · Valley of Roses · Dadès · Merzouga", description: "The road leaves Aït Benhaddou, passes Ouarzazate, Skoura, Valley of Roses, Dadès, and reaches Merzouga.", metric: "About 400 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Marrakech", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Marrakech.", metric: "About 575 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 4, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-4-erg-chegaga",
    category: "saharan",
    title: "4-day loop from Marrakech through Erg Chegaga",
    tagline: "Passes Erg Chegaga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Alnif · Tazarine · Zagora", description: "The road leaves Dadès, passes Tinghir, Todra, Alnif, Tazarine, and reaches Zagora.", metric: "About 295 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Zagora · Tamegroute · Tinfou · M'Hamid · Erg Chegaga", description: "The road leaves Zagora, passes Tamegroute, Tinfou, M'Hamid, and reaches Erg Chegaga.", metric: "About 180 km", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" },
    { day: 4, title: "Erg Chegaga · Lake Iriki · Foum Zguid · Taznakht · High Atlas · Marrakech", description: "The road leaves Erg Chegaga, passes Lake Iriki, Foum Zguid, Taznakht, High Atlas, and reaches Marrakech.", metric: "About 420 km", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-4-merzouga-15",
    category: "saharan",
    title: "4-day loop from Marrakech through Merzouga, Ouzoud",
    tagline: "Passes Merzouga, Ouzoud",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp",
    days: [
    { day: 1, title: "Marrakech · Ouzoud · High Atlas · Ounila · Aït Benhaddou", description: "The road leaves Marrakech, passes Ouzoud, High Atlas, Ounila, and reaches Aït Benhaddou.", metric: "About 420 km", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 2, title: "Aït Benhaddou · Ouarzazate · Skoura · Valley of Roses · Dadès · Merzouga", description: "The road leaves Aït Benhaddou, passes Ouarzazate, Skoura, Valley of Roses, Dadès, and reaches Merzouga.", metric: "About 415 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Merzouga, passes Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 230 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 4, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-4-merzouga-16",
    category: "saharan",
    title: "4-day loop from Marrakech through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Rissani · Nkob · Marrakech", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Nkob, and reaches Marrakech.", metric: "About 610 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-4-high-atlas",
    category: "kingdom",
    title: "4-day road from Marrakech to Fes through High Atlas, Tizi n'Tichka, Aït Benhaddou",
    tagline: "Passes High Atlas, Tizi n'Tichka, Aït Benhaddou",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Anti-Atlas · Zagora", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Anti-Atlas, and reaches Zagora.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Zagora · Ramlia · Ouzina", description: "The road leaves Zagora, passes Ramlia, and reaches Ouzina.", metric: "About 200 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Ouzina · Jdaid · Taouz · Khamlia · Rissani · Merzouga", description: "The road leaves Ouzina, passes Jdaid, Taouz, Khamlia, Rissani, and reaches Merzouga.", metric: "About 90 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Midelt · Middle Atlas · Michlifen · Fes", description: "The road leaves Merzouga, passes Erfoud, Midelt, Middle Atlas, Michlifen, and reaches Fes.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-4-tizi-n-tichka",
    category: "kingdom",
    title: "4-day road from Marrakech to Fes through Tizi n'Tichka, Aït Benhaddou, Ouarzazate",
    tagline: "Passes Tizi n'Tichka, Aït Benhaddou, Ouarzazate",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · Tizi n'Tichka · Aït Benhaddou · Ouarzazate · Valley of Roses · Dadès", description: "The road leaves Marrakech, passes Tizi n'Tichka, Aït Benhaddou, Ouarzazate, Valley of Roses, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Anti-Atlas · Alnif · Sidi Ali · Ouzina", description: "The road leaves Dadès, passes Todra, Anti-Atlas, Alnif, Sidi Ali, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Khamlia · Merzouga", description: "The road leaves Ouzina, passes Taouz, Khamlia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Azrou · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Azrou, and reaches Fes.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-agadir-4-merzouga",
    category: "saharan",
    title: "4-day road from Marrakech to Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Merzouga, passes Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 230 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 4, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-4-tizi-n-tichka-20",
    category: "kingdom",
    title: "4-day road from Marrakech to Fes through Tizi n'Tichka, Aït Benhaddou, Ouarzazate via Valley of Roses",
    tagline: "Passes Tizi n'Tichka, Aït Benhaddou, Ouarzazate",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · Tizi n'Tichka · Aït Benhaddou · Ouarzazate · Valley of Roses · Dadès", description: "The road leaves Marrakech, passes Tizi n'Tichka, Aït Benhaddou, Ouarzazate, Valley of Roses, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Jdaid · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, Jdaid, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Erfoud · Ziz Valley · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Erfoud, Ziz Valley, Midelt, and reaches Fes.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-4-casablanca",
    category: "kingdom",
    title: "4-day loop from Marrakech through Casablanca, Rabat, Meknes",
    tagline: "Passes Casablanca, Rabat, Meknes",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/meknes/volubilis-oualili-1.webp",
    days: [
    { day: 1, title: "Marrakech · Casablanca · Rabat", description: "The road leaves Marrakech, passes Casablanca, and reaches Rabat.", metric: "About 350 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Rabat · Meknes · Volubilis · Fes", description: "The road leaves Rabat, passes Meknes, Volubilis, and reaches Fes.", metric: "About 270 km", image: "/images/destinations/meknes/volubilis-oualili-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Fes · Ifrane · Azrou · Khenifra · Beni Mellal · Marrakech", description: "The road leaves Fes, passes Ifrane, Azrou, Khenifra, Beni Mellal, and reaches Marrakech.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-tizi-n-tichka",
    category: "saharan",
    title: "5-day loop from Marrakech through Tizi n'Tichka, High Atlas, Aït Benhaddou",
    tagline: "Passes Tizi n'Tichka, High Atlas, Aït Benhaddou",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · Tizi n'Tichka · High Atlas · Aït Benhaddou · Ouarzazate · Dadès", description: "The road leaves Marrakech, passes Tizi n'Tichka, High Atlas, Aït Benhaddou, Ouarzazate, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Marrakech", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Marrakech.", metric: "About 610 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-agadir-5-high-atlas",
    category: "saharan",
    title: "5-day road from Marrakech to Agadir through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Nkob", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-merzouga",
    category: "saharan",
    title: "5-day loop from Marrakech through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Nkob", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-merzouga-25",
    category: "saharan",
    title: "5-day loop from Marrakech through Merzouga, Ouzina via High Atlas",
    tagline: "Passes Merzouga, Ouzina",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Anti-Atlas · Zagora", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Anti-Atlas, and reaches Zagora.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Zagora · Ramlia · Ouzina", description: "The road leaves Zagora, passes Ramlia, and reaches Ouzina.", metric: "About 200 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Ouzina · Jdaid · Taouz · Khamlia · Rissani · Merzouga", description: "The road leaves Ouzina, passes Jdaid, Taouz, Khamlia, Rissani, and reaches Merzouga.", metric: "About 90 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Skoura · Ouarzazate · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Skoura, Ouarzazate, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-merzouga-26",
    category: "saharan",
    title: "5-day loop from Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Marrakech", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Marrakech.", metric: "About 575 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 5, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-5-merzouga",
    category: "kingdom",
    title: "5-day road from Marrakech to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 500 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-merzouga-28",
    category: "saharan",
    title: "5-day loop from Marrakech through Merzouga via High Atlas",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Marrakech", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Marrakech.", metric: "About 575 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 5, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-erg-chegaga",
    category: "saharan",
    title: "5-day loop from Marrakech through Erg Chegaga",
    tagline: "Passes Erg Chegaga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou", description: "The road leaves Marrakech, passes High Atlas, and reaches Aït Benhaddou.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
    { day: 2, title: "Aït Benhaddou · Ouarzazate · Agdz · Draa Valley · Zagora", description: "The road leaves Aït Benhaddou, passes Ouarzazate, Agdz, Draa Valley, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Zagora · Tamegroute · Tinfou · M'Hamid", description: "The road leaves Zagora, passes Tamegroute, Tinfou, and reaches M'Hamid.", metric: "On the road", image: "/images/destinations/zagora/mhamid.webp" },
    { day: 4, title: "M'Hamid · Erg Chegaga", description: "The road leaves M'Hamid and reaches Erg Chegaga.", metric: "On the road", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" },
    { day: 5, title: "Erg Chegaga · Lake Iriki · Foum Zguid · Taznakht · High Atlas · Marrakech", description: "The road leaves Erg Chegaga, passes Lake Iriki, Foum Zguid, Taznakht, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-5-high-atlas",
    category: "saharan",
    title: "5-day loop from Marrakech through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 330 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-5-tizi-n-tichka",
    category: "kingdom",
    title: "5-day road from Marrakech to Fes through Tizi n'Tichka, Aït Benhaddou, Ouarzazate",
    tagline: "Passes Tizi n'Tichka, Aït Benhaddou, Ouarzazate",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · Tizi n'Tichka · Aït Benhaddou · Ouarzazate · Valley of Roses · Dadès", description: "The road leaves Marrakech, passes Tizi n'Tichka, Aït Benhaddou, Ouarzazate, Valley of Roses, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Jdaid · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, Jdaid, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Erfoud · Ziz Valley · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Erfoud, Ziz Valley, Midelt, and reaches Fes.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-6-casablanca",
    category: "kingdom",
    title: "6-day loop from Marrakech through Casablanca, Rabat, Asilah",
    tagline: "Passes Casablanca, Rabat, Asilah",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech · Casablanca · Rabat", description: "The road leaves Marrakech, passes Casablanca, and reaches Rabat.", metric: "About 350 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Rabat · Asilah", description: "The road leaves Rabat and reaches Asilah.", metric: "About 250 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 3, title: "Asilah · Tangier · Tetouan · Chefchaouen", description: "The road leaves Asilah, passes Tangier, Tetouan, and reaches Chefchaouen.", metric: "About 180 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Chefchaouen", description: "The day stays around Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 5, title: "Chefchaouen · Volubilis · Meknes", description: "The road leaves Chefchaouen, passes Volubilis, and reaches Meknes.", metric: "About 200 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 6, title: "Meknes · Fes", description: "The road leaves Meknes and reaches Fes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-6-merzouga",
    category: "saharan",
    title: "6-day loop from Marrakech through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Anti-Atlas · Zagora", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Anti-Atlas, and reaches Zagora.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Zagora · Ramlia · Ouzina", description: "The road leaves Zagora, passes Ramlia, and reaches Ouzina.", metric: "About 200 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Jdaid · Taouz · Khamlia · Rissani · Merzouga", description: "The road leaves Ouzina, passes Jdaid, Taouz, Khamlia, Rissani, and reaches Merzouga.", metric: "About 90 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-6-essaouira",
    category: "saharan",
    title: "6-day loop from Marrakech through Essaouira",
    tagline: "Passes Essaouira",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/essaouira/essaouira-main-beach-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech · Essaouira", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, Marrakech, and reaches Essaouira.", metric: "About 500 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 6, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "About 180 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" }
    ]
  },
  {
    id: "road-marrakech-rabat-6-merzouga",
    category: "kingdom",
    title: "6-day road from Marrakech to Rabat through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Merzouga · Rissani · Erfoud · Midelt · Boulajoul", description: "The road leaves Ouzina, passes Merzouga, Rissani, Erfoud, Midelt, and reaches Boulajoul.", metric: "About 375 km", image: "/images/destinations/boulemane/boulemane.webp" },
    { day: 6, title: "Boulajoul · Cedar forest · Azrou · El Hajeb · Meknes · Rabat", description: "The road leaves Boulajoul, passes Cedar forest, Azrou, El Hajeb, Meknes, and reaches Rabat.", metric: "About 385 km", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-marrakech-fes-6-merzouga",
    category: "kingdom",
    title: "6-day road from Marrakech to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Erfoud · Ziz Valley · Midelt", description: "The road leaves Ouzina, passes Taouz, Rissani, Erfoud, Ziz Valley, and reaches Midelt.", metric: "About 320 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 6, title: "Midelt · Middle Atlas · Michlifen · Ifrane · Fes", description: "The road leaves Midelt, passes Middle Atlas, Michlifen, Ifrane, and reaches Fes.", metric: "About 200 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-8-high-atlas",
    category: "saharan",
    title: "8-day loop from Marrakech through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-8-high-atlas-38",
    category: "saharan",
    title: "8-day loop from Marrakech through High Atlas, Aït Benhaddou, Ouarzazate via Skoura",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 7, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-9-merzouga",
    category: "saharan",
    title: "9-day loop from Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "9 Days / 8 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 7, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-14-high-atlas",
    category: "kingdom",
    title: "14-day loop from Marrakech through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "14 Days / 13 Nights",
    image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 500 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 8, title: "Fes · Meknes · Volubilis · Chefchaouen", description: "The road leaves Fes, passes Meknes, Volubilis, and reaches Chefchaouen.", metric: "About 330 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 9, title: "Chefchaouen · Akchour", description: "The road leaves Chefchaouen and reaches Akchour.", metric: "On the road", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
    { day: 10, title: "Chefchaouen · Tetouan · Tangier · Asilah", description: "The road leaves Chefchaouen, passes Tetouan, Tangier, and reaches Asilah.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 11, title: "Asilah · Rabat · Casablanca", description: "The road leaves Asilah, passes Rabat, and reaches Casablanca.", metric: "About 350 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 12, title: "Casablanca · Marrakech", description: "The road leaves Casablanca and reaches Marrakech.", metric: "About 250 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 13, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 14, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-marrakech-15-merzouga",
    category: "saharan",
    title: "15-day loop from Marrakech through Merzouga, Essaouira",
    tagline: "Passes Merzouga, Essaouira",
    duration: "15 Days / 14 Nights",
    image: "/images/destinations/essaouira/essaouira-main-beach-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 3, title: "Essaouira", description: "The day stays around Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 4, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 5, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Skoura, and reaches Dadès.", metric: "About 340 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina · Ramlia · Sidi Ali · Tafraout", description: "The road leaves Ouzina, passes Ramlia, Sidi Ali, and reaches Tafraout.", metric: "About 160 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 9, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 10, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 11, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 12, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 13, title: "Marrakech · Ourika · Setti Fatma", description: "The road leaves Marrakech, passes Ourika, and reaches Setti Fatma.", metric: "On the road", image: "/images/destinations/marrakech/setti-fatma.webp" },
    { day: 14, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 15, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-1-ifrane",
    category: "kingdom",
    title: "1-day loop from Fes through Ifrane, Azrou, Midelt",
    tagline: "Passes Ifrane, Azrou, Midelt",
    duration: "1 Day",
    image: "/images/destinations/midelt/midelt.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Azrou · Midelt · Erfoud · Merzouga", description: "The road leaves Fes, passes Ifrane, Azrou, Midelt, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-2-merzouga",
    category: "kingdom",
    title: "2-day road from Fes to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga · Erfoud · Tinghir · Dadès · Valley of Roses · Marrakech", description: "The road leaves Merzouga, passes Erfoud, Tinghir, Dadès, Valley of Roses, and reaches Marrakech.", metric: "About 580 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-2-merzouga",
    category: "kingdom",
    title: "2-day loop from Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Middle Atlas · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Middle Atlas, and reaches Fes.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-3-merzouga",
    category: "kingdom",
    title: "3-day loop from Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Middle Atlas · Midelt · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Middle Atlas, Midelt, and reaches Merzouga.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-3-merzouga",
    category: "kingdom",
    title: "3-day road from Fes to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Azrou · Midelt · Erfoud · Middle Atlas", description: "The road leaves Fes, passes Ifrane, Azrou, Midelt, Erfoud, and reaches Middle Atlas.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga · Rissani · Erfoud · Todra · Dadès", description: "The road leaves Merzouga, passes Rissani, Erfoud, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Valley of Roses · Skoura · Ouarzazate · Aït Benhaddou · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Skoura, Ouarzazate, Aït Benhaddou, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-4-merzouga",
    category: "kingdom",
    title: "4-day loop from Fes through Merzouga, Ouzoud",
    tagline: "Passes Merzouga, Ouzoud",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp",
    days: [
    { day: 1, title: "Marrakech · Ouzoud · High Atlas · Ounila · Aït Benhaddou", description: "The road leaves Marrakech, passes Ouzoud, High Atlas, Ounila, and reaches Aït Benhaddou.", metric: "About 420 km", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 2, title: "Aït Benhaddou · Ouarzazate · Skoura · Valley of Roses · Dadès · Merzouga", description: "The road leaves Aït Benhaddou, passes Ouarzazate, Skoura, Valley of Roses, Dadès, and reaches Merzouga.", metric: "About 415 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 515 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-4-ifrane",
    category: "kingdom",
    title: "4-day road from Fes to Marrakech through Ifrane, Azrou, Midelt",
    tagline: "Passes Ifrane, Azrou, Midelt",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/midelt/midelt.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Azrou · Midelt · Ziz Valley · Marrakech", description: "The road leaves Fes, passes Ifrane, Azrou, Midelt, Ziz Valley, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Jdaid · Taouz · Rissani · Alnif · Dadès", description: "The road leaves Ouzina, passes Jdaid, Taouz, Rissani, Alnif, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · Tizi n'Tichka · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, Tizi n'Tichka, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-4-merzouga-49",
    category: "kingdom",
    title: "4-day loop from Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Middle Atlas · Midelt · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Middle Atlas, Midelt, and reaches Merzouga.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-5-merzouga",
    category: "kingdom",
    title: "5-day loop from Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 205 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 2, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 270 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-5-merzouga",
    category: "kingdom",
    title: "5-day road from Fes to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-6-merzouga",
    category: "kingdom",
    title: "6-day loop from Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 205 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 2, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 270 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-6-merzouga-53",
    category: "kingdom",
    title: "6-day loop from Fes through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 205 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 2, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 270 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Ramlia · Sidi Ali · Tafraout", description: "The road leaves Ouzina, passes Ramlia, Sidi Ali, and reaches Tafraout.", metric: "About 160 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-6-merzouga-54",
    category: "kingdom",
    title: "6-day loop from Fes through Merzouga via Ifrane",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 6, title: "Marrakech · Agadir", description: "The road leaves Marrakech and reaches Agadir.", metric: "About 240 km", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-7-merzouga",
    category: "kingdom",
    title: "7-day road from Fes to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "7 Days / 6 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-8-merzouga",
    category: "kingdom",
    title: "8-day loop from Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 205 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Rissani · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, Rissani, and reaches Merzouga.", metric: "About 270 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Erfoud · Midelt · Ifrane · Fes", description: "The road leaves Ouzina, passes Taouz, Erfoud, Midelt, Ifrane, and reaches Fes.", metric: "About 490 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 8, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-8-merzouga-57",
    category: "kingdom",
    title: "8-day loop from Fes through Merzouga via Marrakech",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Ziz Valley · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Ziz Valley, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 8, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-8-merzouga",
    category: "kingdom",
    title: "8-day road from Fes to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-fes-marrakech-9-ifrane",
    category: "kingdom",
    title: "9-day road from Fes to Marrakech through Ifrane, Michlifen, Cedar forest",
    tagline: "Passes Ifrane, Michlifen, Cedar forest",
    duration: "9 Days / 8 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-9-essaouira",
    category: "kingdom",
    title: "9-day loop from Fes through Essaouira",
    tagline: "Passes Essaouira",
    duration: "9 Days / 8 Nights",
    image: "/images/destinations/essaouira/essaouira-main-beach-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 4, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Merzouga · Erfoud · Ziz Valley · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Ziz Valley, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 8, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 9, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-fes-fes-10-errachidia",
    category: "kingdom",
    title: "10-day loop from Fes through Errachidia, Merzouga, Taouz",
    tagline: "Passes Errachidia, Merzouga, Taouz",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Fes · Errachidia · Merzouga", description: "The road leaves Fes, passes Errachidia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Merzouga · Taouz · Ouzina", description: "The road leaves Merzouga, passes Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Ramlia · Zagora", description: "The road leaves Ouzina, passes Ramlia, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 4, title: "Zagora · M'Hamid · Erg Chegaga", description: "The road leaves Zagora, passes M'Hamid, and reaches Erg Chegaga.", metric: "On the road", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" },
    { day: 5, title: "Erg Chegaga · Lake Iriki · Foum Zguid · Tata", description: "The road leaves Erg Chegaga, passes Lake Iriki, Foum Zguid, and reaches Tata.", metric: "On the road", image: "/images/destinations/tata/tata.webp" },
    { day: 6, title: "Tata · Taghazout · Sidi Ali · Tafraout", description: "The road leaves Tata, passes Taghazout, Sidi Ali, and reaches Tafraout.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Sidi Ali · Tafraout · Tiznit · Mirleft · Legzira", description: "The road leaves Sidi Ali, passes Tafraout, Tiznit, Mirleft, and reaches Legzira.", metric: "On the road", image: "/images/destinations/sidi-ifni/legzira.webp" },
    { day: 8, title: "Legzira · Agadir", description: "The road leaves Legzira and reaches Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" },
    { day: 9, title: "Agadir · Essaouira", description: "The road leaves Agadir and reaches Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 10, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-2-merzouga",
    category: "saharan",
    title: "2-day loop from Ouarzazate through Merzouga",
    tagline: "Passes Merzouga",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Ouarzazate · Anti-Atlas · Draa Valley · Nkob · Tazarine · Merzouga", description: "The road leaves Ouarzazate, passes Anti-Atlas, Draa Valley, Nkob, Tazarine, and reaches Merzouga.", metric: "About 440 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga · Erfoud · Touroug · Todra · Dadès · Ouarzazate", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, Dadès, and reaches Ouarzazate.", metric: "About 430 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-3-erg-chegaga",
    category: "saharan",
    title: "3-day loop from Ouarzazate through Erg Chegaga",
    tagline: "Passes Erg Chegaga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp",
    days: [
    { day: 1, title: "Ouarzazate · Agdz · Draa Valley", description: "The road leaves Ouarzazate, passes Agdz, and reaches Draa Valley.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Nkob · Zagora · Tamegroute · M'Hamid · Erg Chegaga", description: "The road leaves Nkob, passes Zagora, Tamegroute, M'Hamid, and reaches Erg Chegaga.", metric: "On the road", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" },
    { day: 3, title: "Erg Chegaga · Lake Iriki · Ouarzazate", description: "The road leaves Erg Chegaga, passes Lake Iriki, and reaches Ouarzazate.", metric: "On the road", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-3-merzouga",
    category: "saharan",
    title: "3-day loop from Ouarzazate through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Ouarzazate · Merzouga", description: "The road leaves Ouarzazate and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga", description: "The day stays in the dunes around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Ouarzazate", description: "The road leaves Merzouga and reaches Ouarzazate.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-marrakech-3-skoura",
    category: "saharan",
    title: "3-day road from Ouarzazate to Marrakech through Skoura, Valley of Roses, Dadès",
    tagline: "Passes Skoura, Valley of Roses, Dadès",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/vallee-des-roses.webp",
    days: [
    { day: 1, title: "Ouarzazate · Skoura · Valley of Roses · Dadès · Todra · Merzouga", description: "The road leaves Ouarzazate, passes Skoura, Valley of Roses, Dadès, Todra, and reaches Merzouga.", metric: "About 390 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Rissani · Nkob · Marrakech", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Nkob, and reaches Marrakech.", metric: "About 575 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-4-merzouga",
    category: "saharan",
    title: "4-day loop from Ouarzazate through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Ouarzazate · Anti-Atlas · Agdz · Draa Valley · Nkob · Merzouga", description: "The road leaves Ouarzazate, passes Anti-Atlas, Agdz, Draa Valley, Nkob, and reaches Merzouga.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Erfoud · Touroug · Todra · Ouarzazate", description: "The road leaves Ouzina, passes Taouz, Erfoud, Touroug, Todra, and reaches Ouarzazate.", metric: "About 470 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Ouarzazate", description: "The day stays around Ouarzazate.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-5-merzouga",
    category: "saharan",
    title: "5-day loop from Ouarzazate through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Ouarzazate · Anti-Atlas · Agdz · Draa Valley · Nkob · Merzouga", description: "The road leaves Ouarzazate, passes Anti-Atlas, Agdz, Draa Valley, Nkob, and reaches Merzouga.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Ouzina, passes Taouz, Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Skoura · Aït Benhaddou · Ouarzazate", description: "The road leaves Dadès, passes Valley of Roses, Skoura, Aït Benhaddou, and reaches Ouarzazate.", metric: "About 190 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Ouarzazate", description: "The day stays around Ouarzazate.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-5-dades",
    category: "saharan",
    title: "5-day loop from Ouarzazate through Dadès, Tinghir, Todra",
    tagline: "Passes Dadès, Tinghir, Todra",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Ouarzazate", description: "The day stays around Ouarzazate.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Ouarzazate", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Ouarzazate.", metric: "About 420 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 5, title: "Ouarzazate", description: "The day stays around Ouarzazate.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-6-merzouga",
    category: "saharan",
    title: "6-day loop from Ouarzazate through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Ouarzazate · Anti-Atlas · Agdz · Draa Valley · Nkob · Merzouga", description: "The road leaves Ouarzazate, passes Anti-Atlas, Agdz, Draa Valley, Nkob, and reaches Merzouga.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Erfoud · Touroug · Todra", description: "The road leaves Ouzina, passes Taouz, Erfoud, Touroug, and reaches Todra.", metric: "About 260 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Todra · Tinghir · Dadès", description: "The road leaves Todra, passes Tinghir, and reaches Dadès.", metric: "About 110 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Skoura · Ouarzazate", description: "The road leaves Dadès, passes Valley of Roses, Skoura, and reaches Ouarzazate.", metric: "About 190 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-ouarzazate-ouarzazate-8-ait-benhaddou",
    category: "saharan",
    title: "8-day loop from Ouarzazate through Aït Benhaddou, Anti-Atlas, Agdz",
    tagline: "Passes Aït Benhaddou, Anti-Atlas, Agdz",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/zagora/agdz.webp",
    days: [
    { day: 1, title: "Ouarzazate · Aït Benhaddou", description: "The road leaves Ouarzazate and reaches Aït Benhaddou.", metric: "About 50 km", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
    { day: 2, title: "Ouarzazate · Anti-Atlas · Agdz · Draa Valley · Nkob · Merzouga", description: "The road leaves Ouarzazate, passes Anti-Atlas, Agdz, Draa Valley, Nkob, and reaches Merzouga.", metric: "About 360 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Erfoud · Touroug · Todra", description: "The road leaves Ouzina, passes Taouz, Erfoud, Touroug, and reaches Todra.", metric: "About 260 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Todra · Tinghir · Dadès", description: "The road leaves Todra, passes Tinghir, and reaches Dadès.", metric: "About 110 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Skoura · Aït Benhaddou · Ouarzazate", description: "The road leaves Dadès, passes Valley of Roses, Skoura, Aït Benhaddou, and reaches Ouarzazate.", metric: "About 190 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Ouarzazate", description: "The day stays around Ouarzazate.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" }
    ]
  },
  {
    id: "road-casablanca-casablanca-2-marrakech",
    category: "kingdom",
    title: "2-day loop from Casablanca through Marrakech",
    tagline: "Passes Marrakech",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp",
    days: [
    { day: 1, title: "Casablanca · Marrakech", description: "The road leaves Casablanca and reaches Marrakech.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-casablanca-casablanca-4-zagora",
    category: "kingdom",
    title: "4-day loop from Casablanca through Zagora",
    tagline: "Passes Zagora",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp",
    days: [
    { day: 1, title: "Casablanca · Marrakech", description: "The road leaves Casablanca and reaches Marrakech.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Marrakech · Draa Valley · Zagora", description: "The road leaves Marrakech, passes Draa Valley, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Zagora · Aït Benhaddou · Ouarzazate", description: "The road leaves Zagora, passes Aït Benhaddou, and reaches Ouarzazate.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 4, title: "Ouarzazate · Marrakech · Casablanca", description: "The road leaves Ouarzazate, passes Marrakech, and reaches Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-casablanca-casablanca-4-merzouga",
    category: "kingdom",
    title: "4-day loop from Casablanca through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Casablanca · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Casablanca, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 430 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 2, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Erfoud · Midelt", description: "The road leaves Merzouga, passes Rissani, Erfoud, and reaches Midelt.", metric: "About 300 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 4, title: "Midelt · Azrou · El Hajeb · Meknes · Casablanca", description: "The road leaves Midelt, passes Azrou, El Hajeb, Meknes, and reaches Casablanca.", metric: "About 430 km", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-casablanca-casablanca-5-merzouga",
    category: "kingdom",
    title: "5-day loop from Casablanca through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Casablanca, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 430 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Rissani · Erfoud · Midelt", description: "The road leaves Merzouga, passes Rissani, Erfoud, and reaches Midelt.", metric: "About 300 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 5, title: "Midelt · Azrou · El Hajeb · Meknes · Casablanca", description: "The road leaves Midelt, passes Azrou, El Hajeb, Meknes, and reaches Casablanca.", metric: "About 430 km", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-casablanca-casablanca-6-merzouga",
    category: "kingdom",
    title: "6-day loop from Casablanca through Merzouga, Chefchaouen",
    tagline: "Passes Merzouga, Chefchaouen",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech · Casablanca · Rabat", description: "The road leaves Marrakech, passes Casablanca, and reaches Rabat.", metric: "About 350 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Rabat · Chefchaouen", description: "The road leaves Rabat and reaches Chefchaouen.", metric: "About 260 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-6-merzouga",
    category: "kingdom",
    title: "6-day road from Casablanca to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Casablanca, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 430 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-8-merzouga",
    category: "kingdom",
    title: "8-day road from Casablanca to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/meknes/volubilis-oualili-1.webp",
    days: [
    { day: 1, title: "Casablanca · Rabat", description: "The road leaves Casablanca and reaches Rabat.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Rabat · Meknes · Volubilis · Fes", description: "The road leaves Rabat, passes Meknes, Volubilis, and reaches Fes.", metric: "About 270 km", image: "/images/destinations/meknes/volubilis-oualili-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-9-merzouga",
    category: "kingdom",
    title: "9-day road from Casablanca to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "9 Days / 8 Nights",
    image: "/images/destinations/meknes/bab-mansour-3.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · Rabat · Meknes", description: "The road leaves Casablanca, passes Rabat, and reaches Meknes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 3, title: "Meknes · Fes", description: "The road leaves Meknes and reaches Fes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 4, title: "Fes", description: "The day stays in Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Boulajoul · Midelt · Ziz Valley · Erfoud · Rissani · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Ziz Valley, Erfoud, Rissani, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-9-merzouga-79",
    category: "kingdom",
    title: "9-day road from Casablanca to Marrakech through Merzouga via Fes",
    tagline: "Passes Merzouga",
    duration: "9 Days / 8 Nights",
    image: "/images/destinations/fes/fes-el-bali-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · Fes", description: "The road leaves Casablanca and reaches Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 3, title: "Fes · Merzouga", description: "The road leaves Fes and reaches Merzouga.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Merzouga · Ouzina", description: "The road leaves Merzouga and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Rissani · Dadès", description: "The road leaves Ouzina, passes Rissani, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Marrakech", description: "The road leaves Dadès and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-10-merzouga",
    category: "kingdom",
    title: "10-day road from Casablanca to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp",
    days: [
    { day: 1, title: "Casablanca · Rabat", description: "The road leaves Casablanca and reaches Rabat.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Rabat · Meknes · Volubilis · Fes", description: "The road leaves Rabat, passes Meknes, Volubilis, and reaches Fes.", metric: "About 270 km", image: "/images/destinations/meknes/volubilis-oualili-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 10, title: "Marrakech · Casablanca", description: "The road leaves Marrakech and reaches Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-11-rabat",
    category: "kingdom",
    title: "11-day road from Casablanca to Marrakech through Rabat, Meknes, Volubilis",
    tagline: "Passes Rabat, Meknes, Volubilis",
    duration: "11 Days / 10 Nights",
    image: "/images/destinations/meknes/volubilis-oualili-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · Rabat · Meknes", description: "The road leaves Casablanca, passes Rabat, and reaches Meknes.", metric: "About 240 km", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 3, title: "Meknes · Volubilis · Fes", description: "The road leaves Meknes, passes Volubilis, and reaches Fes.", metric: "On the road", image: "/images/destinations/meknes/volubilis-oualili-1.webp" },
    { day: 4, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 6, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 11, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-11-merzouga",
    category: "kingdom",
    title: "11-day road from Casablanca to Marrakech through Merzouga, Chefchaouen",
    tagline: "Passes Merzouga, Chefchaouen",
    duration: "11 Days / 10 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · Rabat · Asilah", description: "The road leaves Casablanca, passes Rabat, and reaches Asilah.", metric: "About 245 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 3, title: "Asilah · Tangier · Tetouan · Chefchaouen", description: "The road leaves Asilah, passes Tangier, Tetouan, and reaches Chefchaouen.", metric: "About 170 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "About 250 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 5, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 6, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 11, title: "Marrakech · Casablanca", description: "The road leaves Marrakech and reaches Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-casablanca-marrakech-12-merzouga",
    category: "kingdom",
    title: "12-day road from Casablanca to Marrakech through Merzouga, Chefchaouen",
    tagline: "Passes Merzouga, Chefchaouen",
    duration: "12 Days / 11 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · Rabat · Asilah", description: "The road leaves Casablanca, passes Rabat, and reaches Asilah.", metric: "About 245 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 3, title: "Asilah · Tangier · Tetouan · Chefchaouen", description: "The road leaves Asilah, passes Tangier, Tetouan, and reaches Chefchaouen.", metric: "About 170 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "About 250 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 5, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 6, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 9, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 11, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 12, title: "Marrakech · Casablanca", description: "The road leaves Marrakech and reaches Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-casablanca-casablanca-15-chefchaouen",
    category: "kingdom",
    title: "15-day loop from Casablanca through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "15 Days / 14 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Casablanca", description: "The day stays around Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 2, title: "Casablanca · Rabat · Asilah", description: "The road leaves Casablanca, passes Rabat, and reaches Asilah.", metric: "About 245 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 3, title: "Asilah · Tangier · Tetouan · Chefchaouen", description: "The road leaves Asilah, passes Tangier, Tetouan, and reaches Chefchaouen.", metric: "About 170 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "About 250 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 5, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 6, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 9, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 11, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 12, title: "Marrakech · Ourika · Setti Fatma", description: "The road leaves Marrakech, passes Ourika, and reaches Setti Fatma.", metric: "On the road", image: "/images/destinations/marrakech/setti-fatma.webp" },
    { day: 13, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 14, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 15, title: "Marrakech · Casablanca", description: "The road leaves Marrakech and reaches Casablanca.", metric: "About 215 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-rabat-rabat-4-merzouga",
    category: "kingdom",
    title: "4-day loop from Rabat through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Rabat · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Rabat, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 345 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 2, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Erfoud · Midelt", description: "The road leaves Merzouga, passes Rissani, Erfoud, and reaches Midelt.", metric: "About 300 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 4, title: "Midelt · Azrou · El Hajeb · Meknes · Rabat", description: "The road leaves Midelt, passes Azrou, El Hajeb, Meknes, and reaches Rabat.", metric: "About 385 km", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-rabat-rabat-5-merzouga",
    category: "kingdom",
    title: "5-day loop from Rabat through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Rabat, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 345 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Rissani · Erfoud · Midelt", description: "The road leaves Merzouga, passes Rissani, Erfoud, and reaches Midelt.", metric: "About 300 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 5, title: "Midelt · Azrou · El Hajeb · Meknes · Rabat", description: "The road leaves Midelt, passes Azrou, El Hajeb, Meknes, and reaches Rabat.", metric: "About 385 km", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-rabat-tetouan-6-chefchaouen",
    category: "kingdom",
    title: "6-day road from Rabat to Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · Meknes · Fes", description: "The road leaves Rabat, passes Meknes, and reaches Fes.", metric: "About 200 km", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Fes · Chefchaouen", description: "The road leaves Fes and reaches Chefchaouen.", metric: "About 195 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 5, title: "Chefchaouen · Tetouan", description: "The road leaves Chefchaouen and reaches Tetouan.", metric: "About 65 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 6, title: "Tetouan · Rabat · Meknes · Fes", description: "The road leaves Tetouan, passes Rabat, Meknes, and reaches Fes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" }
    ]
  },
  {
    id: "road-rabat-marrakech-6-merzouga",
    category: "kingdom",
    title: "6-day road from Rabat to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Rabat, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 345 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-rabat-marrakech-8-merzouga",
    category: "kingdom",
    title: "8-day road from Rabat to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · El Hajeb · Azrou · Cedar forest · Middle Atlas · Midelt", description: "The road leaves Rabat, passes El Hajeb, Azrou, Cedar forest, Middle Atlas, and reaches Midelt.", metric: "About 345 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-rabat-marrakech-10-merzouga",
    category: "kingdom",
    title: "10-day road from Rabat to Marrakech through Merzouga, Ouzoud",
    tagline: "Passes Merzouga, Ouzoud",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · Meknes · Volubilis · Fes", description: "The road leaves Rabat, passes Meknes, Volubilis, and reaches Fes.", metric: "About 270 km", image: "/images/destinations/meknes/volubilis-oualili-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 10, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-rabat-rabat-12-merzouga",
    category: "kingdom",
    title: "12-day loop from Rabat through Merzouga, Ouzoud, Essaouira",
    tagline: "Passes Merzouga, Ouzoud, Essaouira",
    duration: "12 Days / 11 Nights",
    image: "/images/destinations/essaouira/essaouira-main-beach-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · Meknes · El Hajeb · Azrou · Cedar forest · Midelt", description: "The road leaves Rabat, passes Meknes, El Hajeb, Azrou, Cedar forest, and reaches Midelt.", metric: "About 345 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 10, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 11, title: "Essaouira", description: "The day stays around Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 12, title: "Essaouira · Rabat", description: "The road leaves Essaouira and reaches Rabat.", metric: "About 450 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" }
    ]
  },
  {
    id: "road-rabat-marrakech-15-merzouga",
    category: "kingdom",
    title: "15-day road from Rabat to Marrakech through Merzouga, Ouzoud, Chefchaouen",
    tagline: "Passes Merzouga, Ouzoud, Chefchaouen",
    duration: "15 Days / 14 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Rabat", description: "The day stays around Rabat.", metric: "On the road", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp" },
    { day: 2, title: "Rabat · Asilah", description: "The road leaves Rabat and reaches Asilah.", metric: "About 245 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 3, title: "Asilah · Tangier · Tetouan · Chefchaouen", description: "The road leaves Asilah, passes Tangier, Tetouan, and reaches Chefchaouen.", metric: "About 170 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Chefchaouen · Akchour", description: "The road leaves Chefchaouen and reaches Akchour.", metric: "On the road", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
    { day: 5, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "About 250 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 6, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 7, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 8, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 9, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 11, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 12, title: "Marrakech · Ourika · Setti Fatma", description: "The road leaves Marrakech, passes Ourika, and reaches Setti Fatma.", metric: "On the road", image: "/images/destinations/marrakech/setti-fatma.webp" },
    { day: 13, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 14, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 15, title: "Marrakech · Casablanca", description: "The road leaves Marrakech and reaches Casablanca.", metric: "On the road", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" }
    ]
  },
  {
    id: "road-tangier-tangier-2-asilah",
    category: "kingdom",
    title: "2-day loop from Tangier through Asilah, Chefchaouen, Fes",
    tagline: "Passes Asilah, Chefchaouen, Fes",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Asilah", description: "The road leaves Tangier and reaches Asilah.", metric: "On the road", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 2, title: "Tangier · Chefchaouen · Fes", description: "The road leaves Tangier, passes Chefchaouen, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-4-merzouga",
    category: "kingdom",
    title: "4-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Chefchaouen · Fes", description: "The road leaves Tangier, passes Chefchaouen, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Fes · Ifrane · Michlifen · Midelt · Errachidia · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Midelt, Errachidia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-5-merzouga",
    category: "kingdom",
    title: "5-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Chefchaouen", description: "The road leaves Tangier and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Midelt · Errachidia · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Midelt, Errachidia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-6-merzouga",
    category: "kingdom",
    title: "6-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Chefchaouen", description: "The road leaves Tangier and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Midelt · Errachidia · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Midelt, Errachidia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Ouzina, passes Merzouga, Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-7-merzouga",
    category: "kingdom",
    title: "7-day road from Tangier to Marrakech through Merzouga, Chefchaouen",
    tagline: "Passes Merzouga, Chefchaouen",
    duration: "7 Days / 6 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Chefchaouen", description: "The road leaves Tangier and reaches Chefchaouen.", metric: "About 122 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-8-merzouga",
    category: "kingdom",
    title: "8-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Chefchaouen", description: "The road leaves Tangier and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Fes · Ifrane · Michlifen · Midelt · Errachidia · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Midelt, Errachidia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Ouzina, passes Merzouga, Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-10-chefchaouen",
    category: "kingdom",
    title: "10-day road from Tangier to Marrakech through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tangier · Asilah", description: "The road leaves Tangier and reaches Asilah.", metric: "On the road", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 2, title: "Asilah · Chefchaouen", description: "The road leaves Asilah and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 5, title: "Fes · Ifrane · Azrou · Erfoud · Merzouga", description: "The road leaves Fes, passes Ifrane, Azrou, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 6, title: "Merzouga · Khamlia", description: "The road leaves Merzouga and reaches Khamlia.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Merzouga · Todra · Dadès", description: "The road leaves Merzouga, passes Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 10, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-10-merzouga",
    category: "kingdom",
    title: "10-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp",
    days: [
    { day: 1, title: "Tangier · Tetouan · Chefchaouen", description: "The road leaves Tangier, passes Tetouan, and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Akchour", description: "The road leaves Chefchaouen and reaches Akchour.", metric: "On the road", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
    { day: 3, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Boulajoul · Midelt · Errachidia · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Errachidia, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Ouzina, passes Merzouga, Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 10, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-12-merzouga",
    category: "kingdom",
    title: "12-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "12 Days / 11 Nights",
    image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp",
    days: [
    { day: 1, title: "Tangier · Tetouan · Chefchaouen", description: "The road leaves Tangier, passes Tetouan, and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Akchour", description: "The road leaves Chefchaouen and reaches Akchour.", metric: "On the road", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
    { day: 3, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Boulajoul · Midelt · Errachidia · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Errachidia, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina · Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Ouzina, passes Merzouga, Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 11, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 12, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tangier-tangier-12-chefchaouen",
    category: "kingdom",
    title: "12-day loop from Tangier through Chefchaouen, Fes, Ifrane",
    tagline: "Passes Chefchaouen, Fes, Ifrane",
    duration: "12 Days / 11 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Tangier", description: "The day stays around Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" },
    { day: 2, title: "Tangier · Chefchaouen · Fes", description: "The road leaves Tangier, passes Chefchaouen, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes · Ifrane · Azrou · Midelt", description: "The road leaves Fes, passes Ifrane, Azrou, and reaches Midelt.", metric: "On the road", image: "/images/destinations/midelt/midelt.webp" },
    { day: 4, title: "Midelt · Ziz Valley · Erfoud · Rissani · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, Rissani, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga · Khamlia", description: "The road leaves Merzouga and reaches Khamlia.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga · Taouz · Ouzina", description: "The road leaves Merzouga, passes Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina · Ramlia · Sidi Ali · Tafraout · Alnif · Todra", description: "The road leaves Ouzina, passes Ramlia, Sidi Ali, Tafraout, Alnif, and reaches Todra.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Todra · Dadès · Valley of Roses · Skoura · Ouarzazate", description: "The road leaves Todra, passes Dadès, Valley of Roses, Skoura, and reaches Ouarzazate.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Ouarzazate · Aït Benhaddou · Marrakech", description: "The road leaves Ouarzazate, passes Aït Benhaddou, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
    { day: 11, title: "Marrakech · Tangier", description: "The road leaves Marrakech and reaches Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" },
    { day: 12, title: "Tangier", description: "The day stays around Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" }
    ]
  },
  {
    id: "road-tangier-marrakech-15-merzouga",
    category: "kingdom",
    title: "15-day road from Tangier to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "15 Days / 14 Nights",
    image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp",
    days: [
    { day: 1, title: "Tangier · Tetouan · Chefchaouen", description: "The road leaves Tangier, passes Tetouan, and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Akchour", description: "The road leaves Chefchaouen and reaches Akchour.", metric: "On the road", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
    { day: 3, title: "Chefchaouen · Volubilis · Meknes · Fes", description: "The road leaves Chefchaouen, passes Volubilis, Meknes, and reaches Fes.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Boulajoul · Midelt · Errachidia · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Errachidia, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 8, title: "Ouzina · Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Ouzina, passes Merzouga, Erfoud, Touroug, Todra, and reaches Dadès.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 10, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 11, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 12, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 13, title: "Essaouira · Dadès", description: "The road leaves Essaouira and reaches Dadès.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 14, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 15, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-4-merzouga",
    category: "kingdom",
    title: "4-day loop from Tetouan through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Tetouan · Volubilis · Meknes · Azrou · Middle Atlas · Boulajoul", description: "The road leaves Tetouan, passes Volubilis, Meknes, Azrou, Middle Atlas, and reaches Boulajoul.", metric: "On the road", image: "/images/destinations/boulemane/boulemane.webp" },
    { day: 2, title: "Boulajoul · Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Midelt · Michlifen · Ifrane · Fes", description: "The road leaves Merzouga, passes Erfoud, Midelt, Michlifen, Ifrane, and reaches Fes.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Fes · Chefchaouen · Tetouan", description: "The road leaves Fes, passes Chefchaouen, and reaches Tetouan.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-4-chefchaouen",
    category: "kingdom",
    title: "4-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Cedar forest · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Cedar forest, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Fes · Chefchaouen · Tangier · Tetouan", description: "The road leaves Fes, passes Chefchaouen, Tangier, and reaches Tetouan.", metric: "About 305 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-4-chefchaouen-106",
    category: "kingdom",
    title: "4-day loop from Tetouan through Chefchaouen via Fes",
    tagline: "Passes Chefchaouen",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tetouan · Fes", description: "The road leaves Tetouan and reaches Fes.", metric: "About 260 km", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 3, title: "Fes · Chefchaouen", description: "The road leaves Fes and reaches Chefchaouen.", metric: "About 190 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 4, title: "Chefchaouen · Tetouan", description: "The road leaves Chefchaouen and reaches Tetouan.", metric: "About 130 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-5-chefchaouen",
    category: "kingdom",
    title: "5-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Cedar forest · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Cedar forest, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Chefchaouen · Tangier · Tetouan", description: "The road leaves Chefchaouen, passes Tangier, and reaches Tetouan.", metric: "About 115 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-5-merzouga",
    category: "kingdom",
    title: "5-day loop from Tetouan through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Tetouan · Volubilis · Meknes · Azrou · Middle Atlas · Boulajoul", description: "The road leaves Tetouan, passes Volubilis, Meknes, Azrou, Middle Atlas, and reaches Boulajoul.", metric: "On the road", image: "/images/destinations/boulemane/boulemane.webp" },
    { day: 2, title: "Boulajoul · Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Erfoud · Midelt · Michlifen · Fes", description: "The road leaves Ouzina, passes Taouz, Erfoud, Midelt, Michlifen, and reaches Fes.", metric: "On the road", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Fes · Chefchaouen · Tetouan", description: "The road leaves Fes, passes Chefchaouen, and reaches Tetouan.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-6-chefchaouen",
    category: "kingdom",
    title: "6-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Cedar forest · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Cedar forest, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 5, title: "Fes · Chefchaouen", description: "The road leaves Fes and reaches Chefchaouen.", metric: "About 190 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 6, title: "Chefchaouen · Tangier · Tetouan", description: "The road leaves Chefchaouen, passes Tangier, and reaches Tetouan.", metric: "About 115 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-6-merzouga",
    category: "kingdom",
    title: "6-day loop from Tetouan through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Tetouan · Volubilis · Meknes · Azrou · Middle Atlas · Midelt", description: "The road leaves Tetouan, passes Volubilis, Meknes, Azrou, Middle Atlas, and reaches Midelt.", metric: "About 446 km", image: "/images/destinations/midelt/midelt.webp" },
    { day: 2, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 265 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 515 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 6, title: "Chefchaouen · Tetouan", description: "The road leaves Chefchaouen and reaches Tetouan.", metric: "About 67 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-7-chefchaouen",
    category: "kingdom",
    title: "7-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "7 Days / 6 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Cedar forest · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Cedar forest, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 6, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 7, title: "Chefchaouen · Tangier · Tetouan", description: "The road leaves Chefchaouen, passes Tangier, and reaches Tetouan.", metric: "About 115 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-marrakech-7-merzouga",
    category: "kingdom",
    title: "7-day road from Tetouan to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "7 Days / 6 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tetouan · Chefchaouen", description: "The road leaves Tetouan and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "About 227 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes · Ifrane · Michlifen · Cedar forest · Middle Atlas · Merzouga", description: "The road leaves Fes, passes Ifrane, Michlifen, Cedar forest, Middle Atlas, and reaches Merzouga.", metric: "About 460 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 4, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 6, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-7-merzouga",
    category: "kingdom",
    title: "7-day loop from Tetouan through Merzouga",
    tagline: "Passes Merzouga",
    duration: "7 Days / 6 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Tetouan · Volubilis · Meknes · Azrou · Middle Atlas · Boulajoul", description: "The road leaves Tetouan, passes Volubilis, Meknes, Azrou, Middle Atlas, and reaches Boulajoul.", metric: "About 400 km", image: "/images/destinations/boulemane/boulemane.webp" },
    { day: 2, title: "Boulajoul · Midelt · Ziz Valley · Erfoud · Rissani · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Ziz Valley, Erfoud, Rissani, and reaches Merzouga.", metric: "About 305 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 5, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 6, title: "Fes · Chefchaouen", description: "The road leaves Fes and reaches Chefchaouen.", metric: "About 190 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 7, title: "Chefchaouen · Tetouan", description: "The road leaves Chefchaouen and reaches Tetouan.", metric: "About 130 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-8-chefchaouen",
    category: "kingdom",
    title: "8-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Erfoud · Ziz Valley · Midelt · Cedar forest · Fes", description: "The road leaves Merzouga, passes Erfoud, Ziz Valley, Midelt, Cedar forest, and reaches Fes.", metric: "About 480 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 6, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 7, title: "Fes · Chefchaouen", description: "The road leaves Fes and reaches Chefchaouen.", metric: "About 190 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 8, title: "Chefchaouen · Tangier · Tetouan", description: "The road leaves Chefchaouen, passes Tangier, and reaches Tetouan.", metric: "About 115 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-8-merzouga",
    category: "kingdom",
    title: "8-day loop from Tetouan through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Tetouan · Chefchaouen", description: "The road leaves Tetouan and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "About 195 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Boulajoul · Midelt · Errachidia · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Errachidia, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 305 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Merzouga · Rissani · Erfoud · Boulajoul", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Erfoud, and reaches Boulajoul.", metric: "About 350 km", image: "/images/destinations/boulemane/boulemane.webp" },
    { day: 8, title: "Boulajoul · El Hajeb · Volubilis · Tetouan", description: "The road leaves Boulajoul, passes El Hajeb, Volubilis, and reaches Tetouan.", metric: "About 400 km", image: "/images/destinations/meknes/volubilis-oualili-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-10-chefchaouen",
    category: "kingdom",
    title: "10-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Merzouga · Erfoud · Ziz Valley · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Ziz Valley, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 8, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 9, title: "Fes · Chefchaouen", description: "The road leaves Fes and reaches Chefchaouen.", metric: "About 190 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 10, title: "Chefchaouen · Tangier · Tetouan", description: "The road leaves Chefchaouen, passes Tangier, and reaches Tetouan.", metric: "About 115 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" }
    ]
  },
  {
    id: "road-tetouan-marrakech-10-merzouga",
    category: "kingdom",
    title: "10-day road from Tetouan to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Tetouan · Chefchaouen", description: "The road leaves Tetouan and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "About 195 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Boulajoul · Midelt · Errachidia · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Errachidia, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 305 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Merzouga · Rissani · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 10, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-tetouan-tetouan-12-chefchaouen",
    category: "kingdom",
    title: "12-day loop from Tetouan through Chefchaouen",
    tagline: "Passes Chefchaouen",
    duration: "12 Days / 11 Nights",
    image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Merzouga · Erfoud · Ziz Valley · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Ziz Valley, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 8, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 9, title: "Fes · Meknes · Volubilis · Chefchaouen", description: "The road leaves Fes, passes Meknes, Volubilis, and reaches Chefchaouen.", metric: "About 330 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 10, title: "Chefchaouen · Akchour", description: "The road leaves Chefchaouen and reaches Akchour.", metric: "On the road", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
    { day: 11, title: "Chefchaouen · Tetouan · Tangier · Asilah", description: "The road leaves Chefchaouen, passes Tetouan, Tangier, and reaches Asilah.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 12, title: "Asilah · Tangier · Tetouan", description: "The road leaves Asilah, passes Tangier, and reaches Tetouan.", metric: "About 40 km", image: "/images/destinations/tetouan/royal-palace-gates-1.webp" }
    ]
  },
  {
    id: "road-tetouan-marrakech-14-merzouga",
    category: "kingdom",
    title: "14-day road from Tetouan to Marrakech through Merzouga, Essaouira",
    tagline: "Passes Merzouga, Essaouira",
    duration: "14 Days / 14 Nights",
    image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp",
    days: [
    { day: 1, title: "Tetouan · Chefchaouen", description: "The road leaves Tetouan and reaches Chefchaouen.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 2, title: "Chefchaouen · Fes", description: "The road leaves Chefchaouen and reaches Fes.", metric: "About 195 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 3, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 4, title: "Boulajoul · Midelt · Errachidia · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Boulajoul, passes Midelt, Errachidia, Ziz Valley, Erfoud, and reaches Merzouga.", metric: "About 305 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Merzouga · Rissani · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Touroug, and reaches Dadès.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Marrakech · Ouzoud", description: "The road leaves Marrakech and reaches Ouzoud.", metric: "On the road", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 10, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 11, title: "Essaouira", description: "The day stays around Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 12, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 13, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 14, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-3-merzouga",
    category: "saharan",
    title: "3-day loop from Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Agadir", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Agadir.", metric: "About 650 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-fes-3-merzouga",
    category: "kingdom",
    title: "3-day road from Agadir to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Erfoud · Midelt · Middle Atlas · Michlifen · Fes", description: "The road leaves Merzouga, passes Erfoud, Midelt, Middle Atlas, Michlifen, and reaches Fes.", metric: "About 560 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-agadir-marrakech-3-merzouga",
    category: "saharan",
    title: "3-day road from Agadir to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Nkob · Draa Valley · Anti-Atlas · Marrakech", description: "The road leaves Merzouga, passes Rissani, Nkob, Draa Valley, Anti-Atlas, and reaches Marrakech.", metric: "About 575 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-4-merzouga",
    category: "saharan",
    title: "4-day loop from Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Merzouga, passes Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 230 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 4, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-marrakech-4-merzouga",
    category: "saharan",
    title: "4-day road from Agadir to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Merzouga, passes Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 230 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 4, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-5-merzouga",
    category: "saharan",
    title: "5-day loop from Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-marrakech-5-merzouga",
    category: "saharan",
    title: "5-day road from Agadir to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Agadir, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 500 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-6-marrakech",
    category: "saharan",
    title: "6-day loop from Agadir through Marrakech, High Atlas, Aït Benhaddou",
    tagline: "Passes Marrakech, High Atlas, Aït Benhaddou",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Nkob", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-7-merzouga",
    category: "saharan",
    title: "7-day loop from Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "7 Days / 6 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Marrakech", description: "The road leaves Agadir and reaches Marrakech.", metric: "About 240 km", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · Ouzoud · High Atlas · Ounila · Aït Benhaddou", description: "The road leaves Marrakech, passes Ouzoud, High Atlas, Ounila, and reaches Aït Benhaddou.", metric: "About 420 km", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
    { day: 4, title: "Aït Benhaddou · Ouarzazate · Skoura · Valley of Roses · Dadès · Merzouga", description: "The road leaves Aït Benhaddou, passes Ouarzazate, Skoura, Valley of Roses, Dadès, and reaches Merzouga.", metric: "About 415 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Nkob", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 7, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-8-merzouga",
    category: "saharan",
    title: "8-day loop from Agadir through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Taroudant", description: "The road leaves Agadir and reaches Taroudant.", metric: "About 65 km", image: "/images/destinations/taroudant/taroudant.webp" },
    { day: 2, title: "Taroudant · Taliouine · Taznakht · Agdz · Draa Valley · Nkob", description: "The road leaves Taroudant, passes Taliouine, Taznakht, Agdz, Draa Valley, and reaches Nkob.", metric: "About 340 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 3, title: "Nkob · Tazarine · Alnif · Sidi Ali · Tafraout · Ouzina", description: "The road leaves Nkob, passes Tazarine, Alnif, Sidi Ali, Tafraout, and reaches Ouzina.", metric: "About 230 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Jdaid · Taouz · Khamlia · Rissani · Merzouga", description: "The road leaves Ouzina, passes Jdaid, Taouz, Khamlia, Rissani, and reaches Merzouga.", metric: "About 90 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Agadir", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Agadir.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Agadir", description: "The day stays around Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-8-merzouga-130",
    category: "saharan",
    title: "8-day loop from Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Marrakech", description: "The road leaves Agadir and reaches Marrakech.", metric: "About 240 km", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" },
    { day: 2, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 3, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Nkob", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 7, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Taroudant", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Taroudant.", metric: "About 345 km", image: "/images/destinations/taroudant/taroudant.webp" },
    { day: 8, title: "Taroudant · Agadir", description: "The road leaves Taroudant and reaches Agadir.", metric: "About 65 km", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-10-merzouga",
    category: "saharan",
    title: "10-day loop from Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Agadir · Taroudant", description: "The road leaves Agadir and reaches Taroudant.", metric: "About 65 km", image: "/images/destinations/taroudant/taroudant.webp" },
    { day: 2, title: "Taroudant · Taliouine · Taznakht · Agdz · Draa Valley · Nkob", description: "The road leaves Taroudant, passes Taliouine, Taznakht, Agdz, Draa Valley, and reaches Nkob.", metric: "About 340 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 3, title: "Nkob · Tazarine · Alnif · Sidi Ali · Tafraout · Ouzina", description: "The road leaves Nkob, passes Tazarine, Alnif, Sidi Ali, Tafraout, and reaches Ouzina.", metric: "About 230 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Jdaid · Taouz · Khamlia · Rissani · Merzouga", description: "The road leaves Ouzina, passes Jdaid, Taouz, Khamlia, Rissani, and reaches Merzouga.", metric: "About 90 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 7, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 9, title: "Marrakech · Agadir", description: "The road leaves Marrakech and reaches Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" },
    { day: 10, title: "Agadir", description: "The day stays around Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-13-merzouga",
    category: "kingdom",
    title: "13-day loop from Agadir through Merzouga, Chefchaouen",
    tagline: "Passes Merzouga, Chefchaouen",
    duration: "13 Days / 12 Nights",
    image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
    days: [
    { day: 1, title: "Agadir · Taroudant", description: "The road leaves Agadir and reaches Taroudant.", metric: "About 65 km", image: "/images/destinations/taroudant/taroudant.webp" },
    { day: 2, title: "Taroudant · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Taroudant, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 430 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 515 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 6, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 7, title: "Fes · Meknes · Volubilis · Chefchaouen", description: "The road leaves Fes, passes Meknes, Volubilis, and reaches Chefchaouen.", metric: "About 330 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 8, title: "Chefchaouen · Asilah", description: "The road leaves Chefchaouen and reaches Asilah.", metric: "About 130 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 9, title: "Asilah · Rabat · Casablanca", description: "The road leaves Asilah, passes Rabat, and reaches Casablanca.", metric: "About 350 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 10, title: "Casablanca · Marrakech", description: "The road leaves Casablanca and reaches Marrakech.", metric: "About 250 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 11, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 12, title: "Marrakech · Agadir", description: "The road leaves Marrakech and reaches Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" },
    { day: 13, title: "Agadir", description: "The day stays around Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" }
    ]
  },
  {
    id: "road-agadir-agadir-15-merzouga",
    category: "kingdom",
    title: "15-day loop from Agadir through Merzouga, Chefchaouen, Essaouira",
    tagline: "Passes Merzouga, Chefchaouen, Essaouira",
    duration: "15 Days / 14 Nights",
    image: "/images/destinations/essaouira/essaouira-main-beach-1.webp",
    days: [
    { day: 1, title: "Agadir · Taroudant", description: "The road leaves Agadir and reaches Taroudant.", metric: "About 65 km", image: "/images/destinations/taroudant/taroudant.webp" },
    { day: 2, title: "Taroudant · Anti-Atlas · Taliouine · Taznakht · Aït Benhaddou · Dadès", description: "The road leaves Taroudant, passes Anti-Atlas, Taliouine, Taznakht, Aït Benhaddou, and reaches Dadès.", metric: "About 430 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Taouz · Merzouga · Erfoud · Midelt · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Midelt, and reaches Fes.", metric: "About 515 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 7, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 8, title: "Fes · Meknes · Volubilis · Chefchaouen", description: "The road leaves Fes, passes Meknes, Volubilis, and reaches Chefchaouen.", metric: "About 330 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 9, title: "Chefchaouen · Asilah", description: "The road leaves Chefchaouen and reaches Asilah.", metric: "About 130 km", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 10, title: "Asilah · Rabat · Casablanca", description: "The road leaves Asilah, passes Rabat, and reaches Casablanca.", metric: "About 350 km", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 11, title: "Casablanca · Marrakech", description: "The road leaves Casablanca and reaches Marrakech.", metric: "About 250 km", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp" },
    { day: 12, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 13, title: "Marrakech · Essaouira", description: "The road leaves Marrakech and reaches Essaouira.", metric: "About 190 km", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 14, title: "Essaouira · Agadir", description: "The road leaves Essaouira and reaches Agadir.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 15, title: "Agadir", description: "The day stays around Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" }
    ]
  },
  {
    id: "road-errachidia-errachidia-2-merzouga",
    category: "saharan",
    title: "2-day loop from Errachidia through Merzouga",
    tagline: "Passes Merzouga",
    duration: "2 Days / 1 Night",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Rissani · Erfoud · Errachidia", description: "The road leaves Merzouga, passes Mifis, Khamlia, Rissani, Erfoud, and reaches Errachidia.", metric: "About 155 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-errachidia-errachidia-3-merzouga",
    category: "saharan",
    title: "3-day loop from Errachidia through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Rissani · Erfoud · Aoufous · Errachidia", description: "The road leaves Ouzina, passes Rissani, Erfoud, Aoufous, and reaches Errachidia.", metric: "About 180 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-errachidia-fes-3-merzouga",
    category: "kingdom",
    title: "3-day road from Errachidia to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Erfoud · Ziz Valley · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Ziz Valley, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-errachidia-marrakech-3-merzouga",
    category: "saharan",
    title: "3-day road from Errachidia to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Erfoud · Touroug · Todra · Dadès", description: "The road leaves Merzouga, passes Erfoud, Touroug, Todra, and reaches Dadès.", metric: "About 320 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-errachidia-ouarzazate-3-merzouga",
    category: "saharan",
    title: "3-day road from Errachidia to Ouarzazate through Merzouga",
    tagline: "Passes Merzouga",
    duration: "3 Days / 2 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Ouarzazate", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Ouarzazate.", metric: "About 450 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-errachidia-agadir-4-merzouga",
    category: "saharan",
    title: "4-day road from Errachidia to Agadir through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Rissani · Alnif · Nkob", description: "The road leaves Ouzina, passes Taouz, Merzouga, Rissani, Alnif, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 4, title: "Nkob · Draa Valley · Anti-Atlas · Taznakht · Taliouine · Agadir", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Taznakht, Taliouine, and reaches Agadir.", metric: "About 425 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-errachidia-errachidia-4-merzouga",
    category: "saharan",
    title: "4-day loop from Errachidia through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Rissani · Erfoud · Aoufous · Errachidia", description: "The road leaves Ouzina, passes Rissani, Erfoud, Aoufous, and reaches Errachidia.", metric: "About 180 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-errachidia-marrakech-4-merzouga",
    category: "saharan",
    title: "4-day road from Errachidia to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" }
    ]
  },
  {
    id: "road-errachidia-marrakech-5-merzouga",
    category: "saharan",
    title: "5-day road from Errachidia to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-errachidia-fes-5-merzouga",
    category: "kingdom",
    title: "5-day road from Errachidia to Fes through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Merzouga · Erfoud · Ziz Valley · Fes", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Ziz Valley, and reaches Fes.", metric: "About 530 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" }
    ]
  },
  {
    id: "road-errachidia-marrakech-6-merzouga",
    category: "saharan",
    title: "6-day road from Errachidia to Marrakech through Merzouga",
    tagline: "Passes Merzouga",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Errachidia · Erfoud · Merzouga", description: "The road leaves Errachidia, passes Erfoud, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga · Erfoud · Touroug · Dadès", description: "The road leaves Ouzina, passes Taouz, Merzouga, Erfoud, Touroug, and reaches Dadès.", metric: "About 370 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Dadès · Valley of Roses · Ouarzazate · Aït Benhaddou · High Atlas · Marrakech", description: "The road leaves Dadès, passes Valley of Roses, Ouarzazate, Aït Benhaddou, High Atlas, and reaches Marrakech.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 5, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 6, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-errachidia-errachidia-6-merzouga",
    category: "saharan",
    title: "6-day loop from Errachidia through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Errachidia", description: "The day stays around Errachidia.", metric: "On the road", image: "/images/destinations/merzouga/desert-bivouacs-1.webp" },
    { day: 2, title: "Errachidia · Erfoud · Rissani · Merzouga", description: "The road leaves Errachidia, passes Erfoud, Rissani, and reaches Merzouga.", metric: "About 130 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Ramlia · Sidi Ali · Tafraout", description: "The road leaves Ouzina, passes Ramlia, Sidi Ali, and reaches Tafraout.", metric: "About 160 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Erfoud · Aoufous · Errachidia", description: "The road leaves Ouzina, passes Erfoud, Aoufous, and reaches Errachidia.", metric: "About 180 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-marrakech-draa-valley-4-ouarzazate",
    category: "saharan",
    title: "4-day road from Marrakech to Draa Valley through Ouarzazate, Skoura, Todra",
    tagline: "Passes Ouarzazate, Skoura, Todra",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/ouarzazate/skoura.webp",
    days: [
    { day: 1, title: "Marrakech · Ouarzazate · Skoura · Todra", description: "The road leaves Marrakech, passes Ouarzazate, Skoura, and reaches Todra.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Todra · Merzouga · Ouzina", description: "The road leaves Todra, passes Merzouga, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Ouzina · Ramlia · Zagora", description: "The road leaves Ouzina, passes Ramlia, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 4, title: "Draa Valley · Zagora · Marrakech", description: "The road leaves Draa Valley, passes Zagora, and reaches Marrakech.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-ouarzazate-4-high-atlas",
    category: "saharan",
    title: "4-day road from Marrakech to Ouarzazate through High Atlas, Tizi n'Tichka, Aït Benhaddou",
    tagline: "Passes High Atlas, Tizi n'Tichka, Aït Benhaddou",
    duration: "4 Days / 3 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Skoura, and reaches Dadès.", metric: "About 340 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 300 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Draa Valley · Anti-Atlas · Marrakech", description: "The road leaves Ouzina, passes Taouz, Rissani, Draa Valley, Anti-Atlas, and reaches Marrakech.", metric: "About 605 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-ouarzazate-5-high-atlas",
    category: "saharan",
    title: "5-day road from Marrakech to Ouarzazate through High Atlas, Tizi n'Tichka, Aït Benhaddou",
    tagline: "Passes High Atlas, Tizi n'Tichka, Aït Benhaddou",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 320 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-merzouga-ouzina-5-merzouga",
    category: "saharan",
    title: "5-day road from Merzouga to Ouzina through Merzouga",
    tagline: "Passes Merzouga",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 2, title: "Merzouga · Taouz · Jdaid · Ouzina", description: "The road leaves Merzouga, passes Taouz, Jdaid, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 3, title: "Ouzina · Taouz · Merzouga", description: "The road leaves Ouzina, passes Taouz, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-zagora-merzouga-5-zagora",
    category: "saharan",
    title: "5-day road from Zagora to Merzouga through Zagora",
    tagline: "Passes Zagora",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/zagora/draa-valley-oases-3.webp",
    days: [
    { day: 1, title: "Zagora", description: "The day stays around Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 2, title: "Zagora · Ramlia · Ouzina", description: "The road leaves Zagora, passes Ramlia, and reaches Ouzina.", metric: "About 200 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Ouzina · Taouz · Khamlia · Merzouga", description: "The road leaves Ouzina, passes Taouz, Khamlia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga", description: "The day stays around Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" }
    ]
  },
  {
    id: "road-marrakech-ouarzazate-5-high-atlas-151",
    category: "saharan",
    title: "5-day road from Marrakech to Ouarzazate through High Atlas, Tizi n'Tichka, Aït Benhaddou via Skoura",
    tagline: "Passes High Atlas, Tizi n'Tichka, Aït Benhaddou",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 320 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-anti-atlas-5-high-atlas",
    category: "saharan",
    title: "5-day road from Marrakech to Anti-Atlas through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-anti-atlas-5-high-atlas-153",
    category: "saharan",
    title: "5-day road from Marrakech to Anti-Atlas through High Atlas, Aït Benhaddou, Ouarzazate via Skoura",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 70 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 320 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-ouarzazate-5-high-atlas-154",
    category: "saharan",
    title: "5-day road from Marrakech to Ouarzazate through High Atlas, Tizi n'Tichka, Aït Benhaddou via Skoura (154)",
    tagline: "Passes High Atlas, Tizi n'Tichka, Aït Benhaddou",
    duration: "5 Days / 4 Nights",
    image: "/images/destinations/marrakech/tizi-n-tichka.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Tizi n'Tichka · Aït Benhaddou · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Tizi n'Tichka, Aït Benhaddou, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 5, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 320 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-anti-atlas-6-merzouga",
    category: "saharan",
    title: "6-day road from Marrakech to Anti-Atlas through Merzouga, Ouzina",
    tagline: "Passes Merzouga, Ouzina",
    duration: "6 Days / 5 Nights",
    image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
    days: [
    { day: 1, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 2, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "About 80 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Ouzina", description: "The day stays around Ouzina.", metric: "About 60 km", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Merzouga · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Merzouga, passes Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 230 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" }
    ]
  },
  {
    id: "road-marrakech-anti-atlas-8-high-atlas",
    category: "saharan",
    title: "8-day road from Marrakech to Anti-Atlas through High Atlas, Aït Benhaddou, Ouarzazate",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 290 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 330 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-skoura-8-high-atlas",
    category: "saharan",
    title: "8-day road from Marrakech to Skoura through High Atlas, Ouarzazate, Anti-Atlas",
    tagline: "Passes High Atlas, Ouarzazate, Anti-Atlas",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/tinghir/todgha-gorges-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Ouarzazate · Anti-Atlas · Agdz · Mzouda", description: "The road leaves Marrakech, passes High Atlas, Ouarzazate, Anti-Atlas, Agdz, and reaches Mzouda.", metric: "About 540 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 3, title: "Mzouda · Ramlia", description: "The road leaves Mzouda and reaches Ramlia.", metric: "On the road", image: "/images/destinations/merzouga/desert-bivouacs-1.webp" },
    { day: 4, title: "Ramlia · Ouzina", description: "The road leaves Ramlia and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina · Jdaid · Merzouga", description: "The road leaves Ouzina, passes Jdaid, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Merzouga · Erfoud · Touroug · Tinghir · Dadès · Marrakech", description: "The road leaves Merzouga, passes Erfoud, Touroug, Tinghir, Dadès, and reaches Marrakech.", metric: "About 550 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-fes-ouzina-8-ifrane",
    category: "kingdom",
    title: "8-day road from Fes to Ouzina through Ifrane, Midelt, Errachidia",
    tagline: "Passes Ifrane, Midelt, Errachidia",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/midelt/midelt.webp",
    days: [
    { day: 1, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" },
    { day: 2, title: "Fes · Ifrane · Midelt · Errachidia · Ziz Valley · Merzouga", description: "The road leaves Fes, passes Ifrane, Midelt, Errachidia, Ziz Valley, and reaches Merzouga.", metric: "About 465 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 3, title: "Merzouga · Taouz · Jdaid", description: "The road leaves Merzouga, passes Taouz, and reaches Jdaid.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Jdaid", description: "The day stays around Jdaid.", metric: "On the road", image: "/images/destinations/merzouga/desert-bivouacs-1.webp" },
    { day: 5, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Taouz · Erfoud · Midelt · Ifrane · Fes", description: "The road leaves Ouzina, passes Taouz, Erfoud, Midelt, Ifrane, and reaches Fes.", metric: "About 508 km", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
    { day: 8, title: "Fes", description: "The day stays around Fes.", metric: "On the road", image: "/images/destinations/fes/fes-el-bali-1.webp" }
    ]
  },
  {
    id: "road-marrakech-anti-atlas-8-high-atlas-159",
    category: "saharan",
    title: "8-day road from Marrakech to Anti-Atlas through High Atlas, Aït Benhaddou, Ouarzazate via Skoura",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-marrakech-anti-atlas-8-high-atlas-160",
    category: "saharan",
    title: "8-day road from Marrakech to Anti-Atlas through High Atlas, Aït Benhaddou, Ouarzazate via Skoura (160)",
    tagline: "Passes High Atlas, Aït Benhaddou, Ouarzazate",
    duration: "8 Days / 7 Nights",
    image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
    days: [
    { day: 1, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 2, title: "Marrakech · High Atlas · Aït Benhaddou · Ouarzazate · Skoura · Dadès", description: "The road leaves Marrakech, passes High Atlas, Aït Benhaddou, Ouarzazate, Skoura, and reaches Dadès.", metric: "About 350 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 3, title: "Dadès · Tinghir · Todra · Touroug · Erfoud · Merzouga", description: "The road leaves Dadès, passes Tinghir, Todra, Touroug, Erfoud, and reaches Merzouga.", metric: "About 330 km", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 4, title: "Merzouga · Ouzina · Mifis · Khamlia · Taouz", description: "The road leaves Merzouga, passes Ouzina, Mifis, Khamlia, and reaches Taouz.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Taouz · Rissani · Alnif · Tazarine · Nkob", description: "The road leaves Ouzina, passes Taouz, Rissani, Alnif, Tazarine, and reaches Nkob.", metric: "About 280 km", image: "/images/destinations/zagora/nkob.webp" },
    { day: 6, title: "Nkob · Draa Valley · Anti-Atlas · Ouarzazate · Marrakech", description: "The road leaves Nkob, passes Draa Valley, Anti-Atlas, Ouarzazate, and reaches Marrakech.", metric: "About 325 km", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 7, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" },
    { day: 8, title: "Marrakech", description: "The day stays around Marrakech.", metric: "On the road", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp" }
    ]
  },
  {
    id: "road-algeciras-meknes-10-tangier",
    category: "kingdom",
    title: "10-day road from Algeciras to Meknes through Tangier, Azrou, Midelt",
    tagline: "Passes Tangier, Azrou, Midelt",
    duration: "10 Days / 9 Nights",
    image: "/images/destinations/midelt/midelt.webp",
    days: [
    { day: 1, title: "Algeciras · Tangier", description: "The road leaves Algeciras and reaches Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" },
    { day: 2, title: "Tangier · Azrou · Midelt", description: "The road leaves Tangier, passes Azrou, and reaches Midelt.", metric: "On the road", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Errachidia · Merzouga", description: "The road leaves Midelt, passes Errachidia, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Taouz · Ouzina", description: "The road leaves Merzouga, passes Taouz, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Jdaid · Ramlia", description: "The road leaves Ouzina, passes Jdaid, and reaches Ramlia.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Ramlia · Zagora", description: "The road leaves Ouzina, passes Ramlia, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 8, title: "Zagora · Draa Valley · Alnif · Todra", description: "The road leaves Zagora, passes Draa Valley, Alnif, and reaches Todra.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Todra · Rich · Meknes", description: "The road leaves Todra, passes Rich, and reaches Meknes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 10, title: "Meknes · Tangier · Algeciras", description: "The road leaves Meknes, passes Tangier, and reaches Algeciras.", metric: "On the road", image: "/images/destinations/spain/algeciras.webp" }
    ]
  },
  {
    id: "road-algeciras-chefchaouen-11-tarifa",
    category: "kingdom",
    title: "11-day road from Algeciras to Chefchaouen through Tarifa, Tangier, Azrou",
    tagline: "Passes Tarifa, Tangier, Azrou",
    duration: "11 Days / 10 Nights",
    image: "/images/destinations/spain/tarifa.webp",
    days: [
    { day: 1, title: "Algeciras · Tarifa · Tangier", description: "The road leaves Algeciras, passes Tarifa, and reaches Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" },
    { day: 2, title: "Tangier · Azrou · Midelt", description: "The road leaves Tangier, passes Azrou, and reaches Midelt.", metric: "On the road", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Jdaid · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, Jdaid, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Jdaid · Ramlia", description: "The road leaves Ouzina, passes Jdaid, and reaches Ramlia.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Ramlia · Zagora", description: "The road leaves Ouzina, passes Ramlia, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 8, title: "Zagora · Draa Valley · Nkob · Dadès · Todra", description: "The road leaves Zagora, passes Draa Valley, Nkob, Dadès, and reaches Todra.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Todra · Tametoucht · Agoudal · Rich · Midelt · Meknes", description: "The road leaves Todra, passes Tametoucht, Agoudal, Rich, Midelt, and reaches Meknes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 10, title: "Meknes · Volubilis · Chefchaouen · Tangier", description: "The road leaves Meknes, passes Volubilis, Chefchaouen, and reaches Tangier.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 11, title: "Tangier · Algeciras · Tarifa", description: "The road leaves Tangier, passes Algeciras, and reaches Tarifa.", metric: "On the road", image: "/images/destinations/spain/tarifa.webp" }
    ]
  },
  {
    id: "road-algeciras-chefchaouen-11-tarifa-163",
    category: "kingdom",
    title: "11-day road from Algeciras to Chefchaouen through Tarifa, Tangier, Azrou via Midelt",
    tagline: "Passes Tarifa, Tangier, Azrou",
    duration: "11 Days / 10 Nights",
    image: "/images/destinations/spain/tarifa.webp",
    days: [
    { day: 1, title: "Algeciras · Tarifa · Tangier", description: "The road leaves Algeciras, passes Tarifa, and reaches Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" },
    { day: 2, title: "Tangier · Azrou · Midelt", description: "The road leaves Tangier, passes Azrou, and reaches Midelt.", metric: "On the road", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Jdaid · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, Jdaid, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Jdaid · Ramlia · Ourika", description: "The road leaves Ouzina, passes Jdaid, Ramlia, and reaches Ourika.", metric: "On the road", image: "/images/destinations/marrakech/ourika.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Ramlia · Zagora", description: "The road leaves Ouzina, passes Ramlia, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 8, title: "Zagora · Draa Valley · Nkob · Dadès · Todra", description: "The road leaves Zagora, passes Draa Valley, Nkob, Dadès, and reaches Todra.", metric: "On the road", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
    { day: 9, title: "Todra · Tametoucht · Agoudal · Rich · Midelt · Meknes", description: "The road leaves Todra, passes Tametoucht, Agoudal, Rich, Midelt, and reaches Meknes.", metric: "On the road", image: "/images/destinations/meknes/bab-mansour-3.webp" },
    { day: 10, title: "Meknes · Volubilis · Chefchaouen · Tangier", description: "The road leaves Meknes, passes Volubilis, Chefchaouen, and reaches Tangier.", metric: "On the road", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp" },
    { day: 11, title: "Tangier · Algeciras · Tarifa", description: "The road leaves Tangier, passes Algeciras, and reaches Tarifa.", metric: "On the road", image: "/images/destinations/spain/tarifa.webp" }
    ]
  },
  {
    id: "road-algeciras-asilah-17-tarifa",
    category: "kingdom",
    title: "17-day road from Algeciras to Asilah through Tarifa, Tangier, Azrou",
    tagline: "Passes Tarifa, Tangier, Azrou",
    duration: "17 Days / 16 Nights",
    image: "/images/destinations/spain/tarifa.webp",
    days: [
    { day: 1, title: "Algeciras · Tarifa · Tangier", description: "The road leaves Algeciras, passes Tarifa, and reaches Tangier.", metric: "On the road", image: "/images/destinations/tanger/cap-spartel-1.webp" },
    { day: 2, title: "Tangier · Azrou · Midelt", description: "The road leaves Tangier, passes Azrou, and reaches Midelt.", metric: "On the road", image: "/images/destinations/midelt/midelt.webp" },
    { day: 3, title: "Midelt · Ziz Valley · Erfoud · Merzouga", description: "The road leaves Midelt, passes Ziz Valley, Erfoud, and reaches Merzouga.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 4, title: "Merzouga · Mifis · Khamlia · Taouz · Jdaid · Ouzina", description: "The road leaves Merzouga, passes Mifis, Khamlia, Taouz, Jdaid, and reaches Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 5, title: "Ouzina · Jdaid · Ramlia", description: "The road leaves Ouzina, passes Jdaid, and reaches Ramlia.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 6, title: "Ouzina", description: "The day stays around Ouzina.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 7, title: "Ouzina · Ramlia · Zagora", description: "The road leaves Ouzina, passes Ramlia, and reaches Zagora.", metric: "On the road", image: "/images/destinations/zagora/draa-valley-oases-3.webp" },
    { day: 8, title: "Zagora · Erg Chegaga", description: "The road leaves Zagora and reaches Erg Chegaga.", metric: "On the road", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp" },
    { day: 9, title: "Erg Chegaga · Lake Iriki · Foum Zguid · Tata", description: "The road leaves Erg Chegaga, passes Lake Iriki, Foum Zguid, and reaches Tata.", metric: "On the road", image: "/images/destinations/tata/tata.webp" },
    { day: 10, title: "Tata · Taghazout · Sidi Ali · Tafraout", description: "The road leaves Tata, passes Taghazout, Sidi Ali, and reaches Tafraout.", metric: "On the road", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp" },
    { day: 11, title: "Sidi Ali · Tafraout · Tiznit · Mirleft · Legzira", description: "The road leaves Sidi Ali, passes Tafraout, Tiznit, Mirleft, and reaches Legzira.", metric: "On the road", image: "/images/destinations/sidi-ifni/legzira.webp" },
    { day: 12, title: "Legzira · Sidi Ifni · Guelmim", description: "The road leaves Legzira, passes Sidi Ifni, and reaches Guelmim.", metric: "On the road", image: "/images/destinations/guelmim/guelmim.webp" },
    { day: 13, title: "Tiznit · Guelmim · Agadir", description: "The road leaves Tiznit, passes Guelmim, and reaches Agadir.", metric: "On the road", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp" },
    { day: 14, title: "Agadir · Taghazout · Essaouira", description: "The road leaves Agadir, passes Taghazout, and reaches Essaouira.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 15, title: "Essaouira · Marrakech", description: "The road leaves Essaouira and reaches Marrakech.", metric: "On the road", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp" },
    { day: 16, title: "Marrakech · Casablanca · Rabat · Asilah", description: "The road leaves Marrakech, passes Casablanca, Rabat, and reaches Asilah.", metric: "On the road", image: "/images/destinations/asilah/raissouni-palace-1.webp" },
    { day: 17, title: "Asilah · Tangier · Algeciras · Tarifa", description: "The road leaves Asilah, passes Tangier, Algeciras, and reaches Tarifa.", metric: "On the road", image: "/images/destinations/spain/tarifa.webp" }
    ]
  }
];
