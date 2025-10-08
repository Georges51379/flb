import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlayerStats } from "@/data/players";
import { Badge } from "@/components/ui/badge";

interface PlayerStatsTableProps {
  players: PlayerStats[];
  category: string;
}

const PlayerStatsTable = ({ players, category }: PlayerStatsTableProps) => {
  const getCategoryLabel = () => {
    const labels = {
      scorer: { total: 'Total Points', avg: 'PPG', high: 'Career High' },
      assister: { total: 'Total Assists', avg: 'APG', high: 'Career High' },
      rebounder: { total: 'Total Rebounds', avg: 'RPG', high: 'Career High' },
      blocker: { total: 'Total Blocks', avg: 'BPG', high: 'Career High' },
      'three-pointer': { total: 'Total 3PM', avg: '3PM/G', high: 'Career High' }
    };
    return labels[category as keyof typeof labels] || labels.scorer;
  };

  const labels = getCategoryLabel();

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 text-center">Rank</TableHead>
            <TableHead>Player</TableHead>
            <TableHead>Team</TableHead>
            <TableHead>Nationality</TableHead>
            <TableHead>Years</TableHead>
            <TableHead className="text-right">{labels.total}</TableHead>
            <TableHead className="text-right">{labels.avg}</TableHead>
            <TableHead className="text-right">{labels.high}</TableHead>
            <TableHead className="text-center">Seasons</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player, index) => (
            <TableRow key={player.playerId} className="hover-lift">
              <TableCell className="text-center font-bold text-lg">
                {index + 1}
              </TableCell>
              <TableCell className="font-semibold">{player.playerName}</TableCell>
              <TableCell>{player.team}</TableCell>
              <TableCell>
                <Badge variant={player.nationality === 'lebanese' ? 'default' : 'secondary'}>
                  {player.nationality === 'lebanese' ? 'Lebanese' : 'Foreign'}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{player.years}</TableCell>
              <TableCell className="text-right font-semibold">{player.stats.total.toLocaleString()}</TableCell>
              <TableCell className="text-right">{player.stats.perGame.toFixed(1)}</TableCell>
              <TableCell className="text-right text-primary font-semibold">{player.stats.careerHigh}</TableCell>
              <TableCell className="text-center">{player.stats.seasons}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PlayerStatsTable;
