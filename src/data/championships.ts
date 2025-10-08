export interface PlayerMatchStats {
  name: string;
  jerseyNumber: number;
  position: 'PG' | 'SG' | 'SF' | 'PF' | 'C';
  minutes: number;
  points: number;
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  fieldGoals: { made: number; attempted: number };
  threePointers: { made: number; attempted: number };
  freeThrows: { made: number; attempted: number };
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  date: string;
  time: string;
  venue: string;
  status: 'scheduled' | 'completed' | 'live';
  quarterScores?: {
    q1: { home: number; away: number };
    q2: { home: number; away: number };
    q3: { home: number; away: number };
    q4: { home: number; away: number };
  };
  stats?: {
    homeTeam: TeamMatchStats;
    awayTeam: TeamMatchStats;
  };
  lineups?: {
    homeTeam: {
      starters: PlayerMatchStats[];
      bench: PlayerMatchStats[];
    };
    awayTeam: {
      starters: PlayerMatchStats[];
      bench: PlayerMatchStats[];
    };
  };
}

export interface TeamMatchStats {
  fieldGoals: { made: number; attempted: number };
  threePointers: { made: number; attempted: number };
  freeThrows: { made: number; attempted: number };
  rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
}

export interface StandingsEntry {
  position: number;
  team: string;
  played: number;
  won: number;
  lost: number;
  pointsFor: number;
  pointsAgainst: number;
  pointsDiff: number;
  points: number;
}

export interface Competition {
  id: string;
  name: string;
  type: 'league' | 'cup' | 'super-cup';
  season: string;
  division: number;
  description: string;
  format: string;
  currentChampion?: string;
  matches: Match[];
  standings?: StandingsEntry[];
}

export const competitions: Competition[] = [
  {
    id: 'league-div1-2024',
    name: 'Lebanese Basketball League - Division 1',
    type: 'league',
    season: '2023-2024',
    division: 1,
    description: 'The premier basketball championship in Lebanon featuring the top 10 teams.',
    format: 'Round-robin regular season followed by playoffs',
    currentChampion: 'Al Riyadi',
    standings: [
      { position: 1, team: 'Riyadi', played: 22, won: 19, lost: 3, pointsFor: 1845, pointsAgainst: 1623, pointsDiff: 222, points: 41 },
      { position: 2, team: 'Sagesse', played: 22, won: 16, lost: 6, pointsFor: 1723, pointsAgainst: 1598, pointsDiff: 125, points: 38 },
      { position: 3, team: 'Hoops', played: 22, won: 14, lost: 8, pointsFor: 1689, pointsAgainst: 1642, pointsDiff: 47, points: 36 },
      { position: 4, team: 'Beirut', played: 22, won: 13, lost: 9, pointsFor: 1654, pointsAgainst: 1635, pointsDiff: 19, points: 35 },
      { position: 5, team: 'Champville', played: 22, won: 12, lost: 10, pointsFor: 1632, pointsAgainst: 1648, pointsDiff: -16, points: 34 }
    ],
    matches: [
      {
        id: 'm1',
        homeTeam: 'Riyadi',
        awayTeam: 'Sagesse',
        homeScore: 88,
        awayScore: 82,
        date: '2024-03-15',
        time: '19:00',
        venue: 'Nouhad Nawfal Sports Complex',
        status: 'completed',
        quarterScores: {
          q1: { home: 22, away: 20 },
          q2: { home: 24, away: 21 },
          q3: { home: 20, away: 23 },
          q4: { home: 22, away: 18 }
        },
        stats: {
          homeTeam: {
            fieldGoals: { made: 32, attempted: 68 },
            threePointers: { made: 10, attempted: 28 },
            freeThrows: { made: 14, attempted: 18 },
            rebounds: 42,
            assists: 22,
            steals: 8,
            blocks: 5,
            turnovers: 12,
            fouls: 18
          },
          awayTeam: {
            fieldGoals: { made: 30, attempted: 65 },
            threePointers: { made: 8, attempted: 25 },
            freeThrows: { made: 14, attempted: 20 },
            rebounds: 38,
            assists: 19,
            steals: 6,
            blocks: 3,
            turnovers: 15,
            fouls: 20
          }
        },
        lineups: {
          homeTeam: {
            starters: [
              { name: 'Ali Mansour', jerseyNumber: 7, position: 'PG', minutes: 32, points: 18, rebounds: 4, assists: 8, steals: 2, blocks: 0, turnovers: 2, fouls: 3, fieldGoals: { made: 7, attempted: 14 }, threePointers: { made: 2, attempted: 5 }, freeThrows: { made: 2, attempted: 3 } },
              { name: 'Karim El-Hajj', jerseyNumber: 23, position: 'SG', minutes: 30, points: 16, rebounds: 3, assists: 4, steals: 1, blocks: 0, turnovers: 1, fouls: 2, fieldGoals: { made: 6, attempted: 12 }, threePointers: { made: 3, attempted: 7 }, freeThrows: { made: 1, attempted: 2 } },
              { name: 'Hassan Khalil', jerseyNumber: 11, position: 'SF', minutes: 28, points: 14, rebounds: 6, assists: 3, steals: 2, blocks: 1, turnovers: 2, fouls: 4, fieldGoals: { made: 5, attempted: 11 }, threePointers: { made: 2, attempted: 6 }, freeThrows: { made: 2, attempted: 2 } },
              { name: 'Omar Sabbagh', jerseyNumber: 15, position: 'PF', minutes: 35, points: 22, rebounds: 11, assists: 2, steals: 1, blocks: 2, turnovers: 3, fouls: 4, fieldGoals: { made: 9, attempted: 16 }, threePointers: { made: 1, attempted: 3 }, freeThrows: { made: 3, attempted: 4 } },
              { name: 'Amin Hayek', jerseyNumber: 33, position: 'C', minutes: 30, points: 12, rebounds: 10, assists: 2, steals: 1, blocks: 2, turnovers: 2, fouls: 3, fieldGoals: { made: 4, attempted: 8 }, threePointers: { made: 0, attempted: 0 }, freeThrows: { made: 4, attempted: 5 } }
            ],
            bench: [
              { name: 'Rami Farah', jerseyNumber: 5, position: 'PG', minutes: 15, points: 4, rebounds: 2, assists: 3, steals: 1, blocks: 0, turnovers: 1, fouls: 1, fieldGoals: { made: 1, attempted: 4 }, threePointers: { made: 1, attempted: 3 }, freeThrows: { made: 1, attempted: 2 } },
              { name: 'Fadi Nassar', jerseyNumber: 22, position: 'SF', minutes: 10, points: 2, rebounds: 3, assists: 0, steals: 0, blocks: 0, turnovers: 1, fouls: 1, fieldGoals: { made: 0, attempted: 3 }, threePointers: { made: 1, attempted: 4 }, freeThrows: { made: 1, attempted: 2 } }
            ]
          },
          awayTeam: {
            starters: [
              { name: 'Wael Arakji', jerseyNumber: 10, position: 'PG', minutes: 34, points: 20, rebounds: 3, assists: 7, steals: 2, blocks: 0, turnovers: 3, fouls: 4, fieldGoals: { made: 8, attempted: 15 }, threePointers: { made: 2, attempted: 6 }, freeThrows: { made: 2, attempted: 3 } },
              { name: 'Gerard Hadidian', jerseyNumber: 8, position: 'SG', minutes: 29, points: 15, rebounds: 4, assists: 3, steals: 1, blocks: 0, turnovers: 2, fouls: 3, fieldGoals: { made: 6, attempted: 13 }, threePointers: { made: 2, attempted: 5 }, freeThrows: { made: 1, attempted: 2 } },
              { name: 'Elie Rustom', jerseyNumber: 14, position: 'SF', minutes: 27, points: 12, rebounds: 5, assists: 2, steals: 1, blocks: 1, turnovers: 2, fouls: 5, fieldGoals: { made: 5, attempted: 10 }, threePointers: { made: 1, attempted: 4 }, freeThrows: { made: 1, attempted: 2 } },
              { name: 'Jean Abdel Nour', jerseyNumber: 20, position: 'PF', minutes: 32, points: 18, rebounds: 9, assists: 3, steals: 0, blocks: 1, turnovers: 4, fouls: 4, fieldGoals: { made: 7, attempted: 14 }, threePointers: { made: 2, attempted: 5 }, freeThrows: { made: 2, attempted: 4 } },
              { name: 'Fadi El-Khatib', jerseyNumber: 9, position: 'C', minutes: 28, points: 10, rebounds: 8, assists: 1, steals: 1, blocks: 1, turnovers: 2, fouls: 2, fieldGoals: { made: 3, attempted: 7 }, threePointers: { made: 0, attempted: 0 }, freeThrows: { made: 4, attempted: 5 } }
            ],
            bench: [
              { name: 'Ali Haidar', jerseyNumber: 3, position: 'PG', minutes: 18, points: 5, rebounds: 2, assists: 2, steals: 1, blocks: 0, turnovers: 2, fouls: 2, fieldGoals: { made: 1, attempted: 5 }, threePointers: { made: 1, attempted: 5 }, freeThrows: { made: 2, attempted: 3 } },
              { name: 'Tarek Ghanem', jerseyNumber: 25, position: 'SF', minutes: 12, points: 2, rebounds: 4, assists: 1, steals: 0, blocks: 0, turnovers: 0, fouls: 0, fieldGoals: { made: 0, attempted: 1 }, threePointers: { made: 0, attempted: 0 }, freeThrows: { made: 2, attempted: 2 } }
            ]
          }
        }
      },
      {
        id: 'm2',
        homeTeam: 'Hoops',
        awayTeam: 'Beirut',
        date: '2024-03-22',
        time: '18:30',
        venue: 'Hoops Arena',
        status: 'scheduled'
      }
    ]
  },
  {
    id: 'cup-2024',
    name: 'Lebanese Basketball Cup',
    type: 'cup',
    season: '2023-2024',
    division: 1,
    description: 'Annual knockout cup competition featuring teams from all divisions.',
    format: 'Single elimination tournament',
    currentChampion: 'Sagesse',
    matches: [
      {
        id: 'c1',
        homeTeam: 'Riyadi',
        awayTeam: 'Hoops',
        homeScore: 95,
        awayScore: 78,
        date: '2024-02-10',
        time: '20:00',
        venue: 'Nouhad Nawfal Sports Complex',
        status: 'completed'
      }
    ]
  }
];
