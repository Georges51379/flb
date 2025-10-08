export interface PlayerStats {
  playerId: string;
  playerName: string;
  team: string;
  nationality: 'lebanese' | 'foreign';
  years: string;
  category: 'scorer' | 'assister' | 'rebounder' | 'blocker' | 'three-pointer';
  stats: {
    total: number;
    perGame: number;
    seasons: number;
    careerHigh: number;
    careerHighDate?: string;
    careerLow?: number;
    fieldGoalPct?: number;
    threePointPct?: number;
  };
}

export const historicalPlayers: PlayerStats[] = [
  // Scorers
  {
    playerId: 'fadi-elkhati',
    playerName: 'Fadi El Khatib',
    team: 'Multiple Clubs',
    nationality: 'lebanese',
    years: '1997-2019',
    category: 'scorer',
    stats: {
      total: 8542,
      perGame: 22.4,
      seasons: 22,
      careerHigh: 51,
      careerHighDate: '2012-04-15',
      careerLow: 8,
      fieldGoalPct: 48.5,
      threePointPct: 38.2
    }
  },
  {
    playerId: 'jackson-vroman',
    playerName: 'Jackson Vroman',
    team: 'Al Riyadi',
    nationality: 'foreign',
    years: '2009-2015',
    category: 'scorer',
    stats: {
      total: 4523,
      perGame: 26.8,
      seasons: 6,
      careerHigh: 48,
      careerHighDate: '2013-03-22',
      fieldGoalPct: 52.3
    }
  },
  {
    playerId: 'matt-freije',
    playerName: 'Matt Freije',
    team: 'Sagesse',
    nationality: 'foreign',
    years: '2008-2014',
    category: 'scorer',
    stats: {
      total: 3892,
      perGame: 24.1,
      seasons: 6,
      careerHigh: 45,
      fieldGoalPct: 49.8
    }
  },
  // Assisters
  {
    playerId: 'ali-mahmoud',
    playerName: 'Ali Mahmoud',
    team: 'Champville',
    nationality: 'lebanese',
    years: '2005-2020',
    category: 'assister',
    stats: {
      total: 3241,
      perGame: 7.8,
      seasons: 15,
      careerHigh: 18,
      careerHighDate: '2015-11-08'
    }
  },
  {
    playerId: 'jay-youngblood',
    playerName: 'Jay Youngblood',
    team: 'Sagesse',
    nationality: 'foreign',
    years: '2010-2016',
    category: 'assister',
    stats: {
      total: 1876,
      perGame: 9.2,
      seasons: 6,
      careerHigh: 16
    }
  },
  // Rebounders
  {
    playerId: 'jackson-vroman-reb',
    playerName: 'Jackson Vroman',
    team: 'Al Riyadi',
    nationality: 'foreign',
    years: '2009-2015',
    category: 'rebounder',
    stats: {
      total: 2845,
      perGame: 14.2,
      seasons: 6,
      careerHigh: 24
    }
  },
  {
    playerId: 'elie-rustom',
    playerName: 'Elie Rustom',
    team: 'Sagesse',
    nationality: 'lebanese',
    years: '2000-2016',
    category: 'rebounder',
    stats: {
      total: 3456,
      perGame: 8.9,
      seasons: 16,
      careerHigh: 19
    }
  },
  // Shot Blockers
  {
    playerId: 'matt-freije-blocks',
    playerName: 'Matt Freije',
    team: 'Sagesse',
    nationality: 'foreign',
    years: '2008-2014',
    category: 'blocker',
    stats: {
      total: 678,
      perGame: 3.2,
      seasons: 6,
      careerHigh: 9
    }
  },
  {
    playerId: 'jean-abdelnour',
    playerName: 'Jean Abdel Nour',
    team: 'Champville',
    nationality: 'lebanese',
    years: '2008-2022',
    category: 'blocker',
    stats: {
      total: 892,
      perGame: 2.1,
      seasons: 14,
      careerHigh: 7
    }
  },
  // Three-Point Shooters
  {
    playerId: 'wael-arakji-3pt',
    playerName: 'Wael Arakji',
    team: 'Al Riyadi',
    nationality: 'lebanese',
    years: '2012-Present',
    category: 'three-pointer',
    stats: {
      total: 1234,
      perGame: 3.8,
      seasons: 12,
      careerHigh: 9,
      threePointPct: 41.2
    }
  },
  {
    playerId: 'akeem-scott',
    playerName: 'Akeem Scott',
    team: 'Hoops',
    nationality: 'foreign',
    years: '2015-2020',
    category: 'three-pointer',
    stats: {
      total: 892,
      perGame: 4.2,
      seasons: 5,
      careerHigh: 10,
      threePointPct: 43.5
    }
  }
];
