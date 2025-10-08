import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Player } from "@/data/teams";
import { User } from "lucide-react";

interface PlayerRosterProps {
  players: Player[];
}

const PlayerRoster = ({ players }: PlayerRosterProps) => {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Player</TableHead>
            <TableHead className="text-center">#</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Height</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Club</TableHead>
            <TableHead className="text-right">PPG</TableHead>
            <TableHead className="text-right">APG</TableHead>
            <TableHead className="text-right">RPG</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player) => (
            <TableRow key={player.id} className="hover-lift">
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    {player.photo ? (
                      <img src={player.photo} alt={player.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <User className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <span>{player.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-center font-semibold">{player.jerseyNumber}</TableCell>
              <TableCell>{player.position}</TableCell>
              <TableCell>{player.height}</TableCell>
              <TableCell>{player.age}</TableCell>
              <TableCell>{player.club}</TableCell>
              <TableCell className="text-right">{player.stats.pointsPerGame.toFixed(1)}</TableCell>
              <TableCell className="text-right">{player.stats.assistsPerGame.toFixed(1)}</TableCell>
              <TableCell className="text-right">{player.stats.reboundsPerGame.toFixed(1)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PlayerRoster;
