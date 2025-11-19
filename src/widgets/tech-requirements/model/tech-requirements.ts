export interface SpecItem {
  name: string;
  value: string;
}

export interface TechSpecCard {
  title: string;
  items: SpecItem[];
}

export interface TechSpecData {
  cards: TechSpecCard[];
}
