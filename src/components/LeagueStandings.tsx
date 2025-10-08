import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StandingsEntry } from "@/data/championships";
import { Link } from "react-router-dom";

interface LeagueStandingsProps {
  standings: StandingsEntry[];
}

const LeagueStandings = ({ standings }: LeagueStandingsProps) => {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 text-center">Pos</TableHead>
            <TableHead>Team</TableHead>
            <TableHead className="text-center">P</TableHead>
            <TableHead className="text-center">W</TableHead>
            <TableHead className="text-center">L</TableHead>
            <TableHead className="text-center">PF</TableHead>
            <TableHead className="text-center">PA</TableHead>
            <TableHead className="text-center">Diff</TableHead>
            <TableHead className="text-center font-semibold">Pts</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {standings.map((entry) => (
            <TableRow key={entry.position} className="hover-lift">
              <TableCell className="text-center font-bold">{entry.position}</TableCell>
              <TableCell>
                <Link 
                  to={`/teams/${entry.team.toLowerCase()}`}
                  className="font-semibold hover:text-primary transition-colors"
                >
                  {entry.team}
                </Link>
              </TableCell>
              <TableCell className="text-center">{entry.played}</TableCell>
              <TableCell className="text-center text-green-600 dark:text-green-400">{entry.won}</TableCell>
              <TableCell className="text-center text-red-600 dark:text-red-400">{entry.lost}</TableCell>
              <TableCell className="text-center">{entry.pointsFor}</TableCell>
              <TableCell className="text-center">{entry.pointsAgainst}</TableCell>
              <TableCell className={`text-center ${entry.pointsDiff >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {entry.pointsDiff > 0 ? '+' : ''}{entry.pointsDiff}
              </TableCell>
              <TableCell className="text-center font-bold">{entry.points}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default LeagueStandings;
