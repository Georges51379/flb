export interface Player {
  id: string;
  name: string;
  jerseyNumber: number;
  position: string;
  height: string;
  age: number;
  club: string;
  photo?: string;
  stats: {
    pointsPerGame: number;
    assistsPerGame: number;
    reboundsPerGame: number;
  };
}

export interface Coach {
  name: string;
  role: string;
  photo?: string;
  bio?: string;
}

export interface Achievement {
  year: number;
  title: string;
  description: string;
}

export interface NationalTeam {
  id: string;
  name: string;
  category: string;
  gender: 'men' | 'women';
  description: string;
  history: string;
  founded?: number;
  players: Player[];
  coaches: Coach[];
  management: Coach[];
  achievements: Achievement[];
}

export const nationalTeams: NationalTeam[] = [
  {
    id: 'men-first',
    name: "Men's First Team",
    category: 'Senior',
    gender: 'men',
    description: 'The pride of Lebanese basketball, representing the nation in international competitions.',
    history: 'The Lebanese national basketball team has been a dominant force in Asian basketball since the 1950s. With multiple championships and a legacy of excellence, the team continues to inspire generations of Lebanese athletes.',
    founded: 1947,
    players: [
      {
        id: 'p1',
        name: 'Wael Arakji',
        jerseyNumber: 10,
        position: 'Guard',
        height: '1.88m',
        age: 29,
        club: 'Al Riyadi',
        stats: { pointsPerGame: 18.5, assistsPerGame: 4.2, reboundsPerGame: 3.8 }
      },
      {
        id: 'p2',
        name: 'Ali Haidar',
        jerseyNumber: 7,
        position: 'Forward',
        height: '2.01m',
        age: 32,
        club: 'Champville',
        stats: { pointsPerGame: 14.3, assistsPerGame: 2.1, reboundsPerGame: 7.5 }
      },
      {
        id: 'p3',
        name: 'Sergio El Darwich',
        jerseyNumber: 5,
        position: 'Guard',
        height: '1.85m',
        age: 27,
        club: 'Sagesse',
        stats: { pointsPerGame: 12.8, assistsPerGame: 5.6, reboundsPerGame: 2.9 }
      }
    ],
    coaches: [
      { name: 'Jad El Hajj', role: 'Head Coach', bio: 'Former player with 15 years of coaching experience' },
      { name: 'Ghassan Sarkis', role: 'Assistant Coach', bio: 'Specialized in defensive strategies' }
    ],
    management: [
      { name: 'Akram Halabi', role: 'Team Director' },
      { name: 'Dr. Michel Abou Jaoude', role: 'Medical Staff' }
    ],
    achievements: [
      { year: 2022, title: 'FIBA Asia Cup Bronze Medal', description: 'Third place finish in Jakarta' },
      { year: 2017, title: 'FIBA Asia Cup Silver Medal', description: 'Runner-up in Beirut' },
      { year: 2010, title: 'Asian Championship Gold', description: 'Champions in Manila' }
    ]
  },
  {
    id: 'men-u18',
    name: "Men's U18",
    category: 'Under 18',
    gender: 'men',
    description: 'Developing the next generation of Lebanese basketball stars.',
    history: 'The U18 team serves as a crucial stepping stone for young talent, preparing them for senior level competition.',
    players: [
      {
        id: 'u18p1',
        name: 'Karim Zeinoun',
        jerseyNumber: 11,
        position: 'Guard',
        height: '1.82m',
        age: 17,
        club: 'Hoops',
        stats: { pointsPerGame: 15.2, assistsPerGame: 3.8, reboundsPerGame: 2.5 }
      }
    ],
    coaches: [{ name: 'Fadi Khatib', role: 'Head Coach' }],
    management: [{ name: 'Tony Noun', role: 'Team Manager' }],
    achievements: [
      { year: 2023, title: 'Arab Championship Silver', description: 'Second place in Amman' }
    ]
  },
  {
    id: 'women-first',
    name: "Women's First Team",
    category: 'Senior',
    gender: 'women',
    description: 'Lebanon\'s finest female basketball athletes competing at the highest level.',
    history: 'The women\'s national team has been steadily growing, making significant strides in regional competitions.',
    players: [
      {
        id: 'wp1',
        name: 'Natalie Nohra',
        jerseyNumber: 9,
        position: 'Guard',
        height: '1.75m',
        age: 25,
        club: 'Sporting',
        stats: { pointsPerGame: 16.7, assistsPerGame: 4.5, reboundsPerGame: 3.2 }
      }
    ],
    coaches: [{ name: 'Elie Rustom', role: 'Head Coach' }],
    management: [{ name: 'Rita Nassar', role: 'Team Director' }],
    achievements: [
      { year: 2021, title: 'Arab Championship Bronze', description: 'Third place finish' }
    ]
  }
];
