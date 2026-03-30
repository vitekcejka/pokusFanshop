// Player data with position categorization
export interface Player {
  number: number;
  surname: string;
  isGoalkeeper: boolean;
}

export const allPlayers: Player[] = [
  { number: 1, surname: 'Hrdina', isGoalkeeper: true },
  { number: 3, surname: 'Kaká', isGoalkeeper: false },
  { number: 6, surname: 'Polák', isGoalkeeper: false },
  { number: 8, surname: 'Čavoš', isGoalkeeper: false },
  { number: 9, surname: 'Velich', isGoalkeeper: false },
  { number: 10, surname: 'Selnar', isGoalkeeper: false },
  { number: 11, surname: 'Rymarenko', isGoalkeeper: false },
  { number: 13, surname: 'Texl', isGoalkeeper: false },
  { number: 14, surname: 'Vachoušek', isGoalkeeper: false },
  { number: 16, surname: 'Kronus', isGoalkeeper: false },
  { number: 17, surname: 'Kutík', isGoalkeeper: false },
  { number: 18, surname: 'Granečný', isGoalkeeper: false },
  { number: 19, surname: 'Kanakimana', isGoalkeeper: false },
  { number: 20, surname: 'Saal', isGoalkeeper: false },
  { number: 22, surname: 'Mareš', isGoalkeeper: false },
  { number: 23, surname: 'Vorlický', isGoalkeeper: false },
  { number: 24, surname: 'Sváček', isGoalkeeper: true },
  { number: 25, surname: 'Břečka', isGoalkeeper: false },
  { number: 26, surname: 'Vedral', isGoalkeeper: false },
  { number: 27, surname: 'Blecha', isGoalkeeper: false },
  { number: 29, surname: 'Žitný', isGoalkeeper: false },
  { number: 31, surname: 'Gjorgievski', isGoalkeeper: false },
  { number: 32, surname: 'Juroška', isGoalkeeper: false },
  { number: 39, surname: 'Klíma', isGoalkeeper: false },
  { number: 66, surname: 'Hofmann', isGoalkeeper: false },
  { number: 68, surname: 'Janetzký', isGoalkeeper: false },
  { number: 74, surname: 'Cicilia', isGoalkeeper: false },
  { number: 78, surname: 'Prodělal', isGoalkeeper: true },
];

export const getFilteredPlayers = (jerseyType: string): Player[] => {
  // All jersey types show only field players (exclude goalkeepers)
  return allPlayers.filter(player => !player.isGoalkeeper);
};

export const jerseyTypes = [
  { id: 'domaci', name: 'Domácí' },
  { id: 'venkovni', name: 'Venkovní' },
  { id: 'alternativni', name: 'Alternativní' },
];

export const genderCategories = ['Muži', 'Ženy', 'Děti'];
export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const customizations = ['Bez potisku', 'Vybrat hráče', 'Vlastní úprava'];
export const badges = ['Žádná', '2. Liga'];
