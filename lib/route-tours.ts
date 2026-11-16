import type { Tour, TourCategory, TourDay } from "./tours";

const photo = {
  ouzoud: "/images/destinations/azilal/ouzoud-waterfalls-1.webp",
  essaouira: "/images/destinations/essaouira/essaouira-main-beach-1.webp",
  benhaddou: "/images/destinations/ouarzazate/ksar-ait-benhaddou-1.webp",
  marrakech: "/images/destinations/marrakech/jemaa-el-fna-and-souks-1.webp",
  majorelle: "/images/destinations/marrakech/majorelle-and-secret-gardens-1.webp",
  volubilis: "/images/destinations/meknes/volubilis-oualili-1.webp",
  chefchaouen: "/images/destinations/chefchaouen/chefchaouen-kasbah-1.webp",
  dunes: "/images/destinations/merzouga/erg-chebbi-dunes-1.webp",
  camp: "/images/destinations/merzouga/desert-bivouacs-1.webp",
  casablanca: "/images/destinations/casablanca/hassan-ii-mosque-1.webp",
  fes: "/images/destinations/fes/fes-el-bali-1.webp",
  todgha: "/images/destinations/tinghir/todgha-gorges-1.webp",
  rabat: "/images/destinations/rabat/kasbah-of-the-udayas-1.webp",
  tangier: "/images/destinations/tanger/cap-spartel-1.webp",
  atlas: "/images/destinations/imlil/imlil-village-basecamp-1.webp"
} as const;

const stop = (day: number, title: string, description: string, metric: string): Omit<TourDay, "image"> => ({
  day,
  title,
  description,
  metric
});

const journey = (
  id: string,
  category: TourCategory,
  title: string,
  tagline: string,
  duration: string,
  image: string,
  days: Omit<TourDay, "image">[]
): Tour => ({
  id,
  category,
  title,
  tagline,
  duration,
  image,
  days: days.map((item) => ({ ...item, image }))
});

export const routeTours: Tour[] = [
  journey(
    "ouzoud-falls-day",
    "atlas",
    "Ouzoud Waterfalls Day",
    "Olive groves, a boat under the falls and the road back",
    "1 Day / Day Trip",
    photo.ouzoud,
    [stop(1, "Ouzoud from Marrakech", "Cross the plains to Azilal, walk down to the Ouzoud falls and take the small boat where the spray is lightest, then return to Marrakech.", "Duration: 10 Hours")]
  ),
  journey(
    "essaouira-day-from-marrakech",
    "atlantic",
    "Essaouira Day from Marrakech",
    "Argan country, Atlantic ramparts and a harbor lunch",
    "1 Day / Day Trip",
    photo.essaouira,
    [stop(1, "Wind city and back", "Drive through argan groves to Essaouira, walk the Skala and the fishing port, then return to Marrakech by evening.", "Duration: 12 Hours")]
  ),
  journey(
    "ait-benhaddou-day",
    "atlas",
    "Aït Benhaddou and the High Atlas",
    "Tizi n'Tichka, the ksar and the long road home",
    "1 Day / Day Trip",
    photo.benhaddou,
    [stop(1, "Pass, ksar, return", "Climb Tizi n'Tichka, walk the lanes of Aït Benhaddou and pause in Ouarzazate before the drive back to Marrakech.", "Duration: 12 Hours")]
  ),
  journey(
    "marrakech-city-day",
    "atlantic",
    "Marrakech in a Day",
    "Palaces, tombs, gardens and the square at dusk",
    "1 Day / Day Trip",
    photo.marrakech,
    [stop(1, "The red city on foot", "Move from the Koutoubia gardens to Bahia Palace, the Saadian Tombs and Jardin Majorelle, and finish in Jemaa el-Fna as the square fills.", "Duration: 8 Hours")]
  ),
  journey(
    "fes-volubilis-meknes-day",
    "kingdom",
    "Fes, Volubilis and Meknes",
    "Roman stones, a hill town and an imperial gate",
    "1 Day / Day Trip",
    photo.volubilis,
    [stop(1, "North from Fes", "Leave Fes for the Roman site of Volubilis, look down on Moulay Idriss from the viewpoint and walk Meknes to Bab Mansour before returning.", "Duration: 10 Hours")]
  ),
  journey(
    "erfoud-merzouga-day",
    "saharan",
    "Erfoud to Merzouga",
    "Fossils, the dunes and a sunset at Erg Chebbi",
    "1 Day / Day Trip",
    photo.dunes,
    [stop(1, "Dunes and back to Erfoud", "See the fossil workshops in Erfoud, continue to Merzouga for the dunes and a short camel ride, then return to Erfoud.", "Duration: 9 Hours")]
  ),
  journey(
    "fes-chefchaouen-day",
    "kingdom",
    "Fes to Chefchaouen",
    "A long Rif day in the blue medina",
    "1 Day / Day Trip",
    photo.chefchaouen,
    [stop(1, "The blue city and back", "Drive from Fes into the Rif, walk the lanes and the kasbah of Chefchaouen, and return to Fes the same evening.", "Duration: 14 Hours")]
  ),
  journey(
    "errachidia-desert-3",
    "saharan",
    "Errachidia Desert Passage",
    "The Ziz valley, a dune night and the road out",
    "3 Days / 2 Nights",
    photo.camp,
    [
      stop(1, "Into the Ziz", "Follow the Ziz palmeraie from Errachidia toward Erfoud and Merzouga, and reach the edge of Erg Chebbi by late light.", "Drive Time: 4 Hours"),
      stop(2, "Night in the dunes", "Camel into a private camp, dine under canvas and sleep where the dunes block the road noise.", "Duration: Overnight"),
      stop(3, "Sunrise and departure", "Climb a dune at dawn, then leave Merzouga for Errachidia or your next city.", "Drive Time: 4 Hours")
    ]
  ),
  journey(
    "student-south-5",
    "atlas",
    "Five-Day Student Road",
    "Marrakech, the Atlas, one desert night and back",
    "5 Days / 4 Nights",
    photo.atlas,
    [
      stop(1, "Marrakech on foot", "Start in the medina: Koutoubia, the souks and Jemaa el-Fna with a guide who keeps the pace unhurried.", "Duration: 5 Hours"),
      stop(2, "Ourika day", "A valley day to Setti Fatma, with lunch by the river and a return to Marrakech.", "Duration: 8 Hours"),
      stop(3, "Over Tizi n'Tichka", "Cross the High Atlas, walk Aït Benhaddou and sleep in Ouarzazate.", "Drive Time: 5 Hours"),
      stop(4, "Desert night", "Continue to the dunes for a camel trek and one night in camp.", "Drive Time: 5 Hours"),
      stop(5, "Back to Marrakech", "Leave at sunrise and return across the Atlas.", "Drive Time: 9 Hours")
    ]
  ),
  journey(
    "marrakech-desert-loop-3",
    "saharan",
    "Three-Day Desert Loop",
    "Marrakech to the dunes and back",
    "3 Days / 2 Nights",
    photo.dunes,
    [
      stop(1, "Atlas and the kasbah road", "Cross Tizi n'Tichka, see Aït Benhaddou and continue toward the desert gorges.", "Drive Time: 8 Hours"),
      stop(2, "Erg Chebbi camp", "Reach Merzouga, ride into the dunes and stay the night in camp.", "Duration: Overnight"),
      stop(3, "Return to Marrakech", "Sunrise on the sand, then the long road west through the Atlas.", "Drive Time: 9 Hours")
    ]
  ),
  journey(
    "short-erg-chebbi-2",
    "saharan",
    "Two-Day Erg Chebbi Dash",
    "A fast Marrakech road to the dunes and back",
    "2 Days / 1 Night",
    photo.dunes,
    [
      stop(1, "Straight to the dunes", "A long drive from Marrakech to Merzouga, arriving for a sunset camel trek and a night in camp.", "Drive Time: 9 Hours"),
      stop(2, "Dawn and the return", "Watch the dunes at sunrise and drive back to Marrakech.", "Drive Time: 9 Hours")
    ]
  ),
  journey(
    "atlas-kasbahs-sahara-4",
    "saharan",
    "Atlas, Kasbahs and the Sahara",
    "Four days from Marrakech through the south",
    "4 Days / 3 Nights",
    photo.benhaddou,
    [
      stop(1, "Tizi n'Tichka to Ouarzazate", "Cross the pass, walk Aït Benhaddou and sleep near Ouarzazate.", "Drive Time: 5 Hours"),
      stop(2, "Gorges toward Merzouga", "Follow the Dades and Todra valleys, then reach Erg Chebbi.", "Drive Time: 6 Hours"),
      stop(3, "A full dune day", "Sunrise, a quiet afternoon in the sand and a second night in camp.", "Duration: Full day"),
      stop(4, "Home through the mountains", "Leave the desert and return to Marrakech.", "Drive Time: 9 Hours")
    ]
  ),
  journey(
    "fes-to-marrakech-desert-5",
    "saharan",
    "Fes to Marrakech through the Sahara",
    "Five days, one dune night, the imperial south",
    "5 Days / 4 Nights",
    photo.fes,
    [
      stop(1, "Fes medina", "A guided day in Fes el-Bali: the gates, the medina lanes and a rooftop over the city.", "Duration: 5 Hours"),
      stop(2, "Ziz to the dunes", "Leave Fes through the Middle Atlas and the Ziz valley for Merzouga.", "Drive Time: 8 Hours"),
      stop(3, "Erg Chebbi", "Camel trek, camp dinner and sunrise on the dunes.", "Duration: Overnight"),
      stop(4, "Todra and Aït Benhaddou", "Travel west through the gorges to the ksar and Ouarzazate.", "Drive Time: 7 Hours"),
      stop(5, "Arrive in Marrakech", "Cross Tizi n'Tichka and reach Marrakech.", "Drive Time: 5 Hours")
    ]
  ),
  journey(
    "great-south-7",
    "saharan",
    "Great South from Marrakech",
    "A week of kasbahs, gorges and Erg Chebbi",
    "7 Days / 6 Nights",
    photo.todgha,
    [
      stop(1, "Over the Atlas", "Marrakech to Aït Benhaddou and Ouarzazate.", "Drive Time: 5 Hours"),
      stop(2, "Skoura and the Dades", "Palm kasbahs and the valley road to Boumalne.", "Drive Time: 4 Hours"),
      stop(3, "Todra to Merzouga", "Walk the gorge, then continue to the dunes.", "Drive Time: 5 Hours"),
      stop(4, "Dune day", "Sunrise, camel time and a second night in camp.", "Duration: Full day"),
      stop(5, "Rissani and the road west", "The old market town, then back toward the gorges.", "Drive Time: 5 Hours"),
      stop(6, "Ouarzazate night", "A slower kasbah afternoon before the Atlas.", "Drive Time: 4 Hours"),
      stop(7, "Return to Marrakech", "Tizi n'Tichka and the red city.", "Drive Time: 5 Hours")
    ]
  ),
  journey(
    "fes-marrakech-sahara-4",
    "saharan",
    "Sahara from Fes to Marrakech",
    "Four days linking the two imperial cities by sand",
    "4 Days / 3 Nights",
    photo.camp,
    [
      stop(1, "Fes to Merzouga", "A long southbound day through the Ziz to Erg Chebbi.", "Drive Time: 8 Hours"),
      stop(2, "Camp and sunrise", "Night in the dunes and a dawn walk before leaving.", "Duration: Overnight"),
      stop(3, "Gorges and the ksar", "Todra, the Dades and Aït Benhaddou.", "Drive Time: 7 Hours"),
      stop(4, "Marrakech", "Cross the High Atlas and arrive in Marrakech.", "Drive Time: 5 Hours")
    ]
  ),
  journey(
    "marrakech-to-fes-desert-3",
    "saharan",
    "Marrakech to Fes via the Desert",
    "Three days, one way, with a night in the dunes",
    "3 Days / 2 Nights",
    photo.dunes,
    [
      stop(1, "Marrakech to the dunes", "Cross the Atlas and the kasbah valleys to reach Merzouga.", "Drive Time: 9 Hours"),
      stop(2, "Leave the sand for the north", "Sunrise, then the road through the Ziz toward the Middle Atlas.", "Drive Time: 7 Hours"),
      stop(3, "Arrive in Fes", "Finish the crossing in Fes el-Bali.", "Drive Time: 4 Hours")
    ]
  ),
  journey(
    "classic-morocco-11",
    "kingdom",
    "Classic Morocco, Casablanca Loop",
    "Eleven days from the Atlantic to the dunes and Marrakech",
    "11 Days / 10 Nights",
    photo.casablanca,
    [
      stop(1, "Casablanca", "Hassan II Mosque and the corniche, then a quiet first night.", "Duration: 4 Hours"),
      stop(2, "Rabat", "The Kasbah of the Udayas, the Hassan Tower and the Chellah.", "Drive Time: 2 Hours"),
      stop(3, "Meknes and Volubilis", "Roman Volubilis, then Bab Mansour in Meknes, and on to Fes.", "Drive Time: 4 Hours"),
      stop(4, "Fes el-Bali", "A full day in the medina with a private guide.", "Duration: 6 Hours"),
      stop(5, "South to the dunes", "Leave Fes through the Middle Atlas for Merzouga.", "Drive Time: 8 Hours"),
      stop(6, "Erg Chebbi", "Camel trek and a night in camp.", "Duration: Overnight"),
      stop(7, "Todra and the Dades", "West through the gorges.", "Drive Time: 6 Hours"),
      stop(8, "Aït Benhaddou to Marrakech", "The ksar, then Tizi n'Tichka into Marrakech.", "Drive Time: 6 Hours"),
      stop(9, "Marrakech medina", "Palaces, gardens and Jemaa el-Fna.", "Duration: 5 Hours"),
      stop(10, "Marrakech at your pace", "A free day for the souks, Majorelle or a hammam.", "Duration: Full day"),
      stop(11, "Departure", "Transfer to Marrakech or back toward Casablanca.", "Drive Time: 3 Hours")
    ]
  ),
  journey(
    "around-morocco-10",
    "kingdom",
    "Around Morocco in Ten Days",
    "Casablanca, the north, the desert and Marrakech",
    "10 Days / 9 Nights",
    photo.rabat,
    [
      stop(1, "Casablanca arrival", "The mosque and a first walk on the corniche.", "Duration: 3 Hours"),
      stop(2, "Rabat", "Udayas, the tower and the river.", "Drive Time: 2 Hours"),
      stop(3, "Fes", "Volubilis on the way, then the medina of Fes.", "Drive Time: 4 Hours"),
      stop(4, "Fes lanes", "A second day inside Fes el-Bali.", "Duration: 5 Hours"),
      stop(5, "To Merzouga", "The long road south to the dunes.", "Drive Time: 8 Hours"),
      stop(6, "Dune morning", "Sunrise, then west toward Todra.", "Drive Time: 5 Hours"),
      stop(7, "Aït Benhaddou", "The ksar and Ouarzazate.", "Drive Time: 5 Hours"),
      stop(8, "Marrakech", "Over the Atlas into the red city.", "Drive Time: 5 Hours"),
      stop(9, "Marrakech day", "Gardens, palaces and the square.", "Duration: 5 Hours"),
      stop(10, "Onward", "A departure day from Marrakech or Casablanca.", "Drive Time: 3 Hours")
    ]
  ),
  journey(
    "tangier-marrakech-12",
    "kingdom",
    "Tangier to Marrakech",
    "Twelve days from the Strait to the red city",
    "12 Days / 11 Nights",
    photo.tangier,
    [
      stop(1, "Tangier", "The kasbah, the medina and Cap Spartel.", "Duration: 4 Hours"),
      stop(2, "Chefchaouen", "Into the Rif and the blue medina.", "Drive Time: 3 Hours"),
      stop(3, "Blue city morning", "Lanes, the kasbah and a slow lunch before the road.", "Duration: 4 Hours"),
      stop(4, "Fes", "South to Fes el-Bali.", "Drive Time: 4 Hours"),
      stop(5, "Fes medina", "A full guided day in the old city.", "Duration: 6 Hours"),
      stop(6, "Volubilis and south", "Roman stones, then the road toward the Middle Atlas.", "Drive Time: 5 Hours"),
      stop(7, "Merzouga", "The Ziz valley and Erg Chebbi.", "Drive Time: 6 Hours"),
      stop(8, "Dunes", "Sunrise and a camel trek.", "Duration: Full day"),
      stop(9, "Gorges", "Todra and the Dades.", "Drive Time: 5 Hours"),
      stop(10, "Aït Benhaddou", "The ksar and Ouarzazate.", "Drive Time: 4 Hours"),
      stop(11, "Marrakech", "Tizi n'Tichka into Marrakech.", "Drive Time: 5 Hours"),
      stop(12, "Marrakech farewell", "A last medina morning before departure.", "Duration: 3 Hours")
    ]
  ),
  journey(
    "jewish-heritage-14",
    "kingdom",
    "Jewish Heritage of Morocco",
    "Mellahs from Casablanca to Essaouira, with the desert between",
    "14 Days / 13 Nights",
    photo.marrakech,
    [
      stop(1, "Casablanca", "Hassan II Mosque and the mellah quarter around the old synagogues.", "Duration: 4 Hours"),
      stop(2, "Rabat", "The capital's medina and the Bou Regreg.", "Drive Time: 2 Hours"),
      stop(3, "Meknes", "The imperial city and its mellah lanes.", "Drive Time: 2 Hours"),
      stop(4, "Volubilis", "The Roman site, then on to Fes.", "Drive Time: 2 Hours"),
      stop(5, "Fes mellah", "The Jewish cemetery, the old mellah and Fes el-Bali.", "Duration: 6 Hours"),
      stop(6, "Fes at ease", "A second day for the medina and a family table.", "Duration: Full day"),
      stop(7, "Toward the south", "Leave Fes through the cedar country.", "Drive Time: 6 Hours"),
      stop(8, "Merzouga", "The Ziz and a night at Erg Chebbi.", "Drive Time: 5 Hours"),
      stop(9, "Dunes", "Sunrise and the road west.", "Drive Time: 5 Hours"),
      stop(10, "Ouarzazate", "Aït Benhaddou and the kasbah valley.", "Drive Time: 5 Hours"),
      stop(11, "Marrakech", "Over the Atlas into the medina.", "Drive Time: 5 Hours"),
      stop(12, "Marrakech mellah", "The mellah, the palaces and Jemaa el-Fna.", "Duration: 5 Hours"),
      stop(13, "Essaouira", "The Atlantic mellah, the ramparts and the port.", "Drive Time: 3 Hours"),
      stop(14, "Return", "Back toward Marrakech or your departure city.", "Drive Time: 3 Hours")
    ]
  ),
  journey(
    "cooking-morocco-15",
    "kingdom",
    "Morocco Cooking Road",
    "Fifteen days of kitchens, medinas and one desert fire",
    "15 Days / 14 Nights",
    photo.majorelle,
    [
      stop(1, "Casablanca", "Arrival and the Hassan II Mosque.", "Duration: 3 Hours"),
      stop(2, "Rabat market", "A morning market walk, then the kasbah.", "Drive Time: 2 Hours"),
      stop(3, "Fes", "Settle in Fes after Meknes and Volubilis.", "Drive Time: 4 Hours"),
      stop(4, "Fes kitchen", "Cook a couscous or a tagine with a family in the medina.", "Duration: 5 Hours"),
      stop(5, "Fes lanes", "A free day among the gates and the tanneries viewpoint.", "Duration: Full day"),
      stop(6, "Southbound", "Leave for the Middle Atlas.", "Drive Time: 6 Hours"),
      stop(7, "Merzouga", "Arrive at the dunes.", "Drive Time: 5 Hours"),
      stop(8, "Desert bread", "Bake bread at camp and walk the dunes at dawn.", "Duration: Full day"),
      stop(9, "Todra", "The gorge and a valley lunch.", "Drive Time: 5 Hours"),
      stop(10, "Aït Benhaddou", "The ksar, then Ouarzazate.", "Drive Time: 4 Hours"),
      stop(11, "Marrakech", "Cross the Atlas.", "Drive Time: 5 Hours"),
      stop(12, "Marrakech class", "A riad kitchen: salads, bread and a slow tagine.", "Duration: 4 Hours"),
      stop(13, "Gardens and souks", "Majorelle, the spice stalls and Jemaa el-Fna.", "Duration: 5 Hours"),
      stop(14, "Essaouira seafood", "The Atlantic for grilled fish and the ramparts.", "Drive Time: 3 Hours"),
      stop(15, "Departure", "Return to Marrakech or Casablanca.", "Drive Time: 3 Hours")
    ]
  ),
  journey(
    "new-year-morocco-8",
    "kingdom",
    "New Year's Morocco",
    "Eight days, with the year's turn in Marrakech",
    "8 Days / 7 Nights",
    photo.marrakech,
    [
      stop(1, "Casablanca", "Mosque and corniche on arrival.", "Duration: 3 Hours"),
      stop(2, "Rabat to Fes", "A short capital stop, then Fes.", "Drive Time: 5 Hours"),
      stop(3, "Fes", "The medina with a private guide.", "Duration: 5 Hours"),
      stop(4, "To the dunes", "South to Merzouga.", "Drive Time: 8 Hours"),
      stop(5, "Camp, then west", "Sunrise and the road to the gorges.", "Drive Time: 5 Hours"),
      stop(6, "Marrakech", "Aït Benhaddou and the Atlas into the city.", "Drive Time: 7 Hours"),
      stop(7, "New Year's Eve", "The medina by day and a private dinner as the year turns.", "Duration: Full day"),
      stop(8, "Departure", "A late breakfast and the road to the airport.", "Duration: Morning")
    ]
  )
];
