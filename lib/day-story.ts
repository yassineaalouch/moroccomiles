type Place = {
  name: string;
  phrase: string;
  image?: string;
  camp?: boolean;
  town?: boolean;
};

const places: Record<string, Place> = {
  marrakech: { name: "Marrakech", phrase: "the medina and Jemaa el-Fna", image: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp", town: true },
  fes: { name: "Fes", phrase: "the medina of Fes el-Bali", image: "/images/destinations/fes/fes-el-bali-1.webp", town: true },
  meknes: { name: "Meknes", phrase: "the imperial city of Meknes", image: "/images/destinations/meknes/bab-mansour-1.webp", town: true },
  volubilis: { name: "Volubilis", phrase: "the Roman ruins of Volubilis", image: "/images/destinations/meknes/volubilis-oualili-1.webp" },
  "moulay idriss": { name: "Moulay Idriss", phrase: "the holy town of Moulay Idriss", image: "/images/destinations/meknes/moulay-idriss-zerhoun-1.webp", town: true },
  rabat: { name: "Rabat", phrase: "the Kasbah of the Udayas", image: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp", town: true },
  casablanca: { name: "Casablanca", phrase: "the Hassan II Mosque", image: "/images/destinations/casablanca/hassan-ii-mosque-1.webp", town: true },
  tangier: { name: "Tangier", phrase: "the medina and the strait at Tangier", image: "/images/destinations/tanger/cap-spartel-1.webp", town: true },
  tanger: { name: "Tangier", phrase: "the medina and the strait at Tangier", image: "/images/destinations/tanger/cap-spartel-1.webp", town: true },
  tetouan: { name: "Tetouan", phrase: "the Andalusian medina of Tetouan", image: "/images/destinations/tetouan/old-medina-andalusian-architecture-1.webp", town: true },
  chefchaouen: { name: "Chefchaouen", phrase: "the blue medina of Chefchaouen", image: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp", town: true },
  akchour: { name: "Akchour", phrase: "the waterfalls of Akchour", image: "/images/destinations/chefchaouen/akchour-waterfalls-1.webp" },
  asilah: { name: "Asilah", phrase: "the ramparts of Asilah", image: "/images/destinations/asilah/medina-ramparts-1.webp", town: true },
  essaouira: { name: "Essaouira", phrase: "the ramparts and the Atlantic at Essaouira", image: "/images/destinations/essaouira/essaouira-main-beach-1.webp", town: true },
  agadir: { name: "Agadir", phrase: "the bay of Agadir", image: "/images/destinations/agadir/main-beach-and-corniche-1.webp", town: true },
  taghazout: { name: "Taghazout", phrase: "the beach at Taghazout", image: "/images/destinations/agadir/taghazout.webp" },
  imlil: { name: "Imlil", phrase: "the village of Imlil", image: "/images/destinations/imlil/imlil-village-basecamp-1.webp", town: true },
  ouzoud: { name: "Ouzoud", phrase: "the waterfalls of Ouzoud", image: "/images/destinations/azilal/ouzoud-waterfalls-1.webp" },
  "high atlas": { name: "High Atlas", phrase: "the High Atlas crossing", image: "/images/destinations/imlil/mount-toubkal-basecamp-1.webp" },
  "tizi n'tichka": { name: "Tizi n'Tichka", phrase: "the pass of Tizi n'Tichka", image: "/images/destinations/marrakech/tizi-n-tichka.webp" },
  ourika: { name: "Ourika", phrase: "the Ourika valley", image: "/images/destinations/marrakech/ourika.webp" },
  "setti fatma": { name: "Setti Fatma", phrase: "the riverside at Setti Fatma", image: "/images/destinations/marrakech/setti-fatma.webp" },
  telouet: { name: "Telouet", phrase: "the Kasbah of Telouet", image: "/images/destinations/ouarzazate/telouet.webp" },
  "aït benhaddou": { name: "Aït Benhaddou", phrase: "the ksar of Aït Benhaddou", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
  "ait benhaddou": { name: "Aït Benhaddou", phrase: "the ksar of Aït Benhaddou", image: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp" },
  ouarzazate: { name: "Ouarzazate", phrase: "the kasbah town of Ouarzazate", image: "/images/destinations/ouarzazate/taourirt-kasbah-1.webp", town: true },
  skoura: { name: "Skoura", phrase: "the kasbahs of Skoura", image: "/images/destinations/ouarzazate/skoura.webp" },
  "anti-atlas": { name: "Anti-Atlas", phrase: "the Anti-Atlas" },
  "middle atlas": { name: "Middle Atlas", phrase: "the Middle Atlas", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
  "cedar forest": { name: "Cedar forest", phrase: "the cedar forest", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp" },
  azrou: { name: "Azrou", phrase: "the cedar forest near Azrou", image: "/images/destinations/azrou/cedars-forest-and-cedre-gouraud-1.webp", town: true },
  ifrane: { name: "Ifrane", phrase: "the alpine town of Ifrane", image: "/images/destinations/ifrane/lion-of-ifrane-1.webp", town: true },
  michlifen: { name: "Michlifen", phrase: "the Michlifen plateau", image: "/images/destinations/ifrane/michlifen-ski-resort-1.webp" },
  "el hajeb": { name: "El Hajeb", phrase: "the kasbah of El Hajeb", image: "/images/destinations/el-hajeb/el-hajeb.webp" },
  boulemane: { name: "Boulemane", phrase: "the town of Boulemane", image: "/images/destinations/boulemane/boulemane.webp", town: true },
  khenifra: { name: "Khenifra", phrase: "the town of Khenifra", image: "/images/destinations/khenifra/khenifra.webp", town: true },
  "beni mellal": { name: "Beni Mellal", phrase: "the town of Beni Mellal", image: "/images/destinations/beni-mellal/beni-mellal.webp", town: true },
  "valley of roses": { name: "Valley of Roses", phrase: "the Valley of Roses", image: "/images/destinations/tinghir/vallee-des-roses.webp" },
  dadès: { name: "Dadès", phrase: "the Dadès gorges", image: "/images/destinations/tinghir/dades-gorges-monkey-fingers-rock-1.webp" },
  dades: { name: "Dadès", phrase: "the Dadès gorges", image: "/images/destinations/tinghir/dades-gorges-monkey-fingers-rock-1.webp" },
  todra: { name: "Todra", phrase: "the Todra gorges", image: "/images/destinations/tinghir/todgha-gorges-1.webp" },
  tinghir: { name: "Tinghir", phrase: "the palmeraie of Tinghir", image: "/images/destinations/tinghir/tinghir-palmeraie-1.webp", town: true },
  agoudal: { name: "Agoudal", phrase: "the high road near Agoudal", image: "/images/destinations/tinghir/agoudal.webp" },
  agdz: { name: "Agdz", phrase: "the kasbah road at Agdz", image: "/images/destinations/zagora/agdz.webp" },
  "draa valley": { name: "Draa Valley", phrase: "the Draa valley", image: "/images/destinations/zagora/draa-valley-oases-1.webp" },
  zagora: { name: "Zagora", phrase: "the palm oasis of Zagora", image: "/images/destinations/zagora/draa-valley-oases-1.webp", town: true },
  tamegroute: { name: "Tamegroute", phrase: "the library and potters of Tamegroute", image: "/images/destinations/zagora/tamegroute-library-and-green-pottery-1.webp" },
  tinfou: { name: "Tinfou", phrase: "the dunes of Tinfou", image: "/images/destinations/zagora/tinfou.webp" },
  "m'hamid": { name: "M'Hamid", phrase: "the desert edge at M'Hamid", image: "/images/destinations/zagora/mhamid.webp" },
  "erg chegaga": { name: "Erg Chegaga", phrase: "the dunes of Erg Chegaga", image: "/images/destinations/zagora/erg-chigaga-wild-dunes-1.webp", camp: true },
  "lake iriki": { name: "Lake Iriki", phrase: "the dry bed of Lake Iriki", image: "/images/destinations/zagora/lac-iriki.webp" },
  nkob: { name: "Nkob", phrase: "the ksar of Nkob", image: "/images/destinations/zagora/nkob.webp" },
  tazarine: { name: "Tazarine", phrase: "the oasis at Tazarine", image: "/images/destinations/zagora/tazarine.webp" },
  "ziz valley": { name: "Ziz Valley", phrase: "the Ziz valley", image: "/images/destinations/errachidia/vallee-du-ziz.webp" },
  erfoud: { name: "Erfoud", phrase: "the town of Erfoud", image: "/images/destinations/errachidia/erfoud.webp", town: true },
  rissani: { name: "Rissani", phrase: "the gate of Rissani", image: "/images/destinations/errachidia/rissani.webp", town: true },
  merzouga: { name: "Merzouga", phrase: "the dunes of Erg Chebbi", image: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp", camp: true },
  khamlia: { name: "Khamlia", phrase: "the village of Khamlia", image: "/images/destinations/merzouga/khamlia-gnawa-village-1.webp" },
  midelt: { name: "Midelt", phrase: "the town of Midelt", image: "/images/destinations/midelt/midelt.webp", town: true },
  rich: { name: "Rich", phrase: "the town of Rich", image: "/images/destinations/midelt/rich.webp", town: true },
  taroudant: { name: "Taroudant", phrase: "the ramparts of Taroudant", image: "/images/destinations/taroudant/taroudant.webp", town: true },
  taliouine: { name: "Taliouine", phrase: "the hills of Taliouine", image: "/images/destinations/taroudant/taliouine.webp" },
  tafraout: { name: "Tafraout", phrase: "the granite hills of Tafraout", image: "/images/destinations/tiznit/tafraout.webp" },
  tiznit: { name: "Tiznit", phrase: "the walls of Tiznit", image: "/images/destinations/tiznit/tiznit.webp", town: true },
  tata: { name: "Tata", phrase: "the square of Tata", image: "/images/destinations/tata/tata.webp", town: true },
  "foum zguid": { name: "Foum Zguid", phrase: "the oasis town of Foum Zguid", image: "/images/destinations/tata/foum-zguid.webp", town: true },
  mirleft: { name: "Mirleft", phrase: "the coast at Mirleft", image: "/images/destinations/sidi-ifni/mirleft.webp" },
  legzira: { name: "Legzira", phrase: "the arches of Legzira", image: "/images/destinations/sidi-ifni/legzira.webp" },
  "sidi ifni": { name: "Sidi Ifni", phrase: "the ocean town of Sidi Ifni", image: "/images/destinations/sidi-ifni/sidi-ifni.webp", town: true },
  guelmim: { name: "Guelmim", phrase: "the gate of Guelmim", image: "/images/destinations/guelmim/guelmim.webp", town: true },
  algeciras: { name: "Algeciras", phrase: "the port of Algeciras", image: "/images/destinations/spain/algeciras.webp" },
  tarifa: { name: "Tarifa", phrase: "the strait at Tarifa", image: "/images/destinations/spain/tarifa.webp" }
};

function normalize(value: string) {
  return value.toLowerCase().replace(/’/g, "'").replace(/\s+/g, " ").trim();
}

function resolvePlace(name: string, title: string): Place {
  const key = normalize(name);
  if (key === "tafraout" && /sidi ali/i.test(title)) {
    return { name, phrase: "the desert oasis called Tafraout" };
  }
  if ((key === "taghazout" || key === "tagazoute") && /tata|sidi ali/i.test(title)) {
    return { name: "Taghazout", phrase: "the village of Taghazout" };
  }
  return places[key] ?? { name, phrase: name };
}

function listPhrases(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export type DayStop = {
  name: string;
  image?: string;
};

export function placesInDay(title: string): DayStop[] {
  const names = title.split("·").map((part) => part.trim()).filter(Boolean);
  const seen = new Set<string>();
  const stops: DayStop[] = [];
  for (const name of names) {
    const place = resolvePlace(name, title);
    if (!place.image || seen.has(place.image)) continue;
    seen.add(place.image);
    stops.push({ name: place.name, image: place.image });
  }
  return stops;
}

export function dayStory(day: { title: string; description: string; metric: string }) {
  const templated = day.description.startsWith("The road leaves") || day.description.startsWith("The day stays");
  if (!templated) return day.description;

  const names = day.title.split("·").map((part) => part.trim()).filter(Boolean);
  const stops = names.map((name) => resolvePlace(name, day.title));
  const distance = day.metric.startsWith("About") ? ` The drive is ${day.metric.replace(/^About/, "about")}.` : "";

  if (stops.length <= 1 || day.description.startsWith("The day stays")) {
    const place = stops[0] ?? { name: day.title, phrase: day.title };
    if (place.camp) {
      return `The day stays in ${place.name}. The morning is on the dunes, with a camel walk out to the camp. Dinner is served there, and the night stays in the sand.${distance}`;
    }
    if (place.town) {
      return `The day stays in ${place.name}. The morning is for ${place.phrase}, with time to walk slowly and sit for tea. The night is in town.${distance}`;
    }
    return `The day stays around ${place.name}. The time is for ${place.phrase}, without a long transfer, and the night remains on site.${distance}`;
  }

  const start = stops[0];
  const end = stops[stops.length - 1];
  const middle = stops.slice(1, -1);
  const via = middle.length ? ` On the way, the road visits ${listPhrases(middle.map((stop) => stop.phrase))}.` : "";
  const night = end.camp
    ? " A camel ride goes out to the camp for dinner and the night."
    : end.town
      ? " There is time to walk before the night."
      : " The night is on site.";

  return `The morning leaves ${start.name}.${via} You arrive in ${end.name} in the afternoon.${distance}${night}`;
}
