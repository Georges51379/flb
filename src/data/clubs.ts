import { Player, Coach, Achievement } from './teams';

export interface ClubTeam {
  id: string;
  name: string;
  fullName: string;
  founded: number;
  division: number;
  colors: string[];
  logo?: string;
  arena: string;
  arenaCapacity: number;
  history: string;
  championships: { year: number; title: string }[];
  currentRoster: Player[];
  coaches: Coach[];
  management: Coach[];
  seasonStats: {
    played: number;
    won: number;
    lost: number;
    pointsFor: number;
    pointsAgainst: number;
  };
}

export const clubTeams: ClubTeam[] = [
  {
    id: 'riyadi',
    name: 'Riyadi',
    fullName: 'Al Riyadi Beirut',
    founded: 1934,
    division: 1,
    colors: ['#FFD700', '#000000'],
    arena: 'Nouhad Nawfal Sports Complex',
    arenaCapacity: 3500,
    history: 'Al Riyadi is the most successful club in Lebanese basketball history, with numerous domestic and international titles. Founded in 1934, the club has been a powerhouse in Asian basketball.',
    championships: [
      { year: 2023, title: 'Lebanese League Championship' },
      { year: 2022, title: 'Lebanese League Championship' },
      { year: 2019, title: 'Asian Champions Cup' },
      { year: 2017, title: 'Lebanese League Championship' }
    ],
    currentRoster: [
      {
        id: 'rp1',
        name: 'Wael Arakji',
        jerseyNumber: 10,
        position: 'Guard',
        height: '1.88m',
        age: 29,
        club: 'Al Riyadi',
        stats: { pointsPerGame: 19.2, assistsPerGame: 4.5, reboundsPerGame: 3.9 }
      },
      {
        id: 'rp2',
        name: 'Ahmad Ibrahim',
        jerseyNumber: 15,
        position: 'Center',
        height: '2.08m',
        age: 31,
        club: 'Al Riyadi',
        stats: { pointsPerGame: 13.8, assistsPerGame: 1.2, reboundsPerGame: 9.5 }
      }
    ],
    coaches: [
      { name: 'Aleksandar Trifunovic', role: 'Head Coach', bio: 'Serbian coach with extensive European experience' }
    ],
    management: [
      { name: 'Khalil Arakji', role: 'Club President' }
    ],
    seasonStats: {
      played: 22,
      won: 19,
      lost: 3,
      pointsFor: 1845,
      pointsAgainst: 1623
    }
  },
  {
    id: 'sagesse',
    name: 'Sagesse',
    fullName: 'Hekmeh Sports Club',
    founded: 1943,
    division: 1,
    colors: ['#FF0000', '#FFFFFF'],
    arena: 'Ghazir Club',
    arenaCapacity: 2800,
    history: 'Sagesse (Hekmeh) is one of Lebanon\'s most prestigious basketball clubs with a rich history of success both domestically and internationally.',
    championships: [
      { year: 2021, title: 'Lebanese Cup' },
      { year: 2018, title: 'Lebanese League Championship' },
      { year: 2016, title: 'Lebanese Super Cup' }
    ],
    currentRoster: [
      {
        id: 'sp1',
        name: 'Sergio El Darwich',
        jerseyNumber: 5,
        position: 'Guard',
        height: '1.85m',
        age: 27,
        club: 'Sagesse',
        stats: { pointsPerGame: 14.5, assistsPerGame: 6.1, reboundsPerGame: 3.2 }
      }
    ],
    coaches: [
      { name: 'Toni Doumit', role: 'Head Coach' }
    ],
    management: [
      { name: 'Father Khalil Aoun', role: 'Club President' }
    ],
    seasonStats: {
      played: 22,
      won: 16,
      lost: 6,
      pointsFor: 1723,
      pointsAgainst: 1598
    }
  },
  {
    id: 'hoops',
    name: 'Hoops',
    fullName: 'Hoops Club',
    founded: 2000,
    division: 1,
    colors: ['#0066CC', '#FFFFFF'],
    arena: 'Hoops Arena',
    arenaCapacity: 2500,
    history: 'A modern basketball club that has quickly risen through the ranks to become a competitive force in Lebanese basketball.',
    championships: [
      { year: 2020, title: 'Lebanese Cup' }
    ],
    currentRoster: [],
    coaches: [
      { name: 'Ghassan Sarkis', role: 'Head Coach' }
    ],
    management: [],
    seasonStats: {
      played: 22,
      won: 14,
      lost: 8,
      pointsFor: 1689,
      pointsAgainst: 1642
    }
  }
];
