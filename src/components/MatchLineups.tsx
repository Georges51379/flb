import { PlayerMatchStats } from "@/data/championships";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface MatchLineupsProps {
  lineups: {
    homeTeam: {
      starters: PlayerMatchStats[];
      bench: PlayerMatchStats[];
    };
    awayTeam: {
      starters: PlayerMatchStats[];
      bench: PlayerMatchStats[];
    };
  };
  homeTeam: string;
  awayTeam: string;
}

const MatchLineups = ({ lineups, homeTeam, awayTeam }: MatchLineupsProps) => {
  const PlayerTable = ({ players, teamName }: { players: PlayerMatchStats[]; teamName: string }) => (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Player</TableHead>
            <TableHead className="text-center">POS</TableHead>
            <TableHead className="text-center">MIN</TableHead>
            <TableHead className="text-center">PTS</TableHead>
            <TableHead className="text-center">REB</TableHead>
            <TableHead className="text-center">AST</TableHead>
            <TableHead className="text-center">FG</TableHead>
            <TableHead className="text-center">3P</TableHead>
            <TableHead className="text-center">FT</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player, index) => (
            <TableRow key={index}>
              <TableCell className="font-bold">{player.jerseyNumber}</TableCell>
              <TableCell className="font-medium">{player.name}</TableCell>
              <TableCell className="text-center">
                <Badge variant="outline">{player.position}</Badge>
              </TableCell>
              <TableCell className="text-center">{player.minutes}</TableCell>
              <TableCell className="text-center font-bold">{player.points}</TableCell>
              <TableCell className="text-center">{player.rebounds}</TableCell>
              <TableCell className="text-center">{player.assists}</TableCell>
              <TableCell className="text-center text-sm">
                {player.fieldGoals.made}/{player.fieldGoals.attempted}
              </TableCell>
              <TableCell className="text-center text-sm">
                {player.threePointers.made}/{player.threePointers.attempted}
              </TableCell>
              <TableCell className="text-center text-sm">
                {player.freeThrows.made}/{player.freeThrows.attempted}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Home Team */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-primary">{homeTeam}</h3>
        
        {/* Starters */}
        <Card className="mb-6">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge>Starting Lineup</Badge>
            </div>
            <PlayerTable players={lineups.homeTeam.starters} teamName={homeTeam} />
          </CardContent>
        </Card>

        {/* Bench */}
        {lineups.homeTeam.bench.length > 0 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary">Bench</Badge>
              </div>
              <PlayerTable players={lineups.homeTeam.bench} teamName={homeTeam} />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Away Team */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-secondary">{awayTeam}</h3>
        
        {/* Starters */}
        <Card className="mb-6">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-center gap-2 mb-4">
              <Badge>Starting Lineup</Badge>
            </div>
            <PlayerTable players={lineups.awayTeam.starters} teamName={awayTeam} />
          </CardContent>
        </Card>

        {/* Bench */}
        {lineups.awayTeam.bench.length > 0 && (
          <Card>
            <CardContent className="pt-6 pb-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary">Bench</Badge>
              </div>
              <PlayerTable players={lineups.awayTeam.bench} teamName={awayTeam} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MatchLineups;
