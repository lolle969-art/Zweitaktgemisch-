export interface Mofa {
  id: string;
  name: string;
  brand: string;
  year: string;
  mixtures: MixtureRatio[];
  description?: string;
}

export interface MixtureRatio {
  ratio: string; // e.g., "1:50", "1:33", "1:25"
  oilPerLiter: number; // ml of oil per liter of fuel
  type: "standard" | "historical" | "sport";
  description?: string;
}

export const mofas: Mofa[] = [
  {
    id: "puch-maxi-n",
    name: "Puch Maxi N",
    brand: "Puch",
    year: "1970s-1980s",
    description: "Klassisches Mofa aus Österreich",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Modernes Standard-Mischungsverhältnis",
      },
      {
        ratio: "1:25",
        oilPerLiter: 40,
        type: "historical",
        description: "Historisches Verhältnis für ältere Motoren",
      },
    ],
  },
  {
    id: "puch-maxi-s",
    name: "Puch Maxi S",
    brand: "Puch",
    year: "1970s-1990s",
    description: "Sport-Variante des Puch Maxi",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard für normale Fahrweise",
      },
      {
        ratio: "1:33",
        oilPerLiter: 30,
        type: "sport",
        description: "Für sportliche Fahrweise empfohlen",
      },
    ],
  },
  {
    id: "puch-maxi-mv",
    name: "Puch Maxi MV",
    brand: "Puch",
    year: "1980s-1990s",
    description: "Motorrad-Variante",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
      {
        ratio: "1:100",
        oilPerLiter: 10,
        type: "standard",
        description: "Mit synthetischem Öl",
      },
    ],
  },
  {
    id: "zundapp-cs50",
    name: "Zündapp CS 50",
    brand: "Zündapp",
    year: "1970s-1980s",
    description: "Deutsches Klassiker-Mofa",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Modernes Verhältnis",
      },
      {
        ratio: "1:33",
        oilPerLiter: 30,
        type: "historical",
        description: "Historisches Verhältnis",
      },
    ],
  },
  {
    id: "kreidler-florett",
    name: "Kreidler Florett",
    brand: "Kreidler",
    year: "1960s-1980s",
    description: "Legendäres deutsches Mofa",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
      {
        ratio: "1:33",
        oilPerLiter: 30,
        type: "historical",
        description: "Historisches Verhältnis",
      },
    ],
  },
  {
    id: "simson-s50",
    name: "Simson S50",
    brand: "Simson",
    year: "1980s-2000s",
    description: "Ostdeutsches Mofa-Klassiker",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
      {
        ratio: "1:33",
        oilPerLiter: 30,
        type: "historical",
        description: "Für ältere Modelle",
      },
    ],
  },
  {
    id: "vespa-50",
    name: "Vespa 50",
    brand: "Vespa",
    year: "1960s-1980s",
    description: "Italienischer Roller-Klassiker",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
      {
        ratio: "1:40",
        oilPerLiter: 25,
        type: "historical",
        description: "Historisches Verhältnis",
      },
    ],
  },
  {
    id: "piaggio-ciao",
    name: "Piaggio Ciao",
    brand: "Piaggio",
    year: "1960s-2000s",
    description: "Italienischer Klassiker",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
    ],
  },
  {
    id: "hercules-prima",
    name: "Hercules Prima",
    brand: "Hercules",
    year: "1970s-1990s",
    description: "Deutsches Mofa",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
      {
        ratio: "1:33",
        oilPerLiter: 30,
        type: "historical",
        description: "Historisches Verhältnis",
      },
    ],
  },
  {
    id: "mobylette-av88",
    name: "Mobylette AV88",
    brand: "Mobylette",
    year: "1970s-1980s",
    description: "Französisches Mofa",
    mixtures: [
      {
        ratio: "1:50",
        oilPerLiter: 20,
        type: "standard",
        description: "Standard-Mischung",
      },
      {
        ratio: "1:40",
        oilPerLiter: 25,
        type: "historical",
        description: "Historisches Verhältnis",
      },
    ],
  },
];

export function calculateOilAmount(
  fuelLiters: number,
  ratio: string
): { oil: number; percentage: number } {
  const [oilPart, fuelPart] = ratio.split(":").map(Number);
  const oil = (fuelLiters * oilPart) / fuelPart;
  const percentage = (oilPart / (oilPart + fuelPart)) * 100;
  return { oil: Math.round(oil * 100) / 100, percentage: Math.round(percentage * 100) / 100 };
}

export function getMofaById(id: string): Mofa | undefined {
  return mofas.find((m) => m.id === id);
}

export function getAllBrands(): string[] {
  return Array.from(new Set(mofas.map((m) => m.brand))).sort();
}
