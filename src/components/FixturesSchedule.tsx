import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Match } from "@/data/championships";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface FixturesScheduleProps {
  matches: Match[];
  competitionId: string;
}

const FixturesSchedule = ({ matches, competitionId }: FixturesScheduleProps) => {
  const getStatusBadge = (status: Match['status']) => {
    const variants = {
      completed: 'default',
      live: 'destructive',
      scheduled: 'secondary'
    } as const;
    
    return <Badge variant={variants[status]}>{status.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <Card key={match.id} className="hover-lift">
          <CardContent className="pt-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  {getStatusBadge(match.status)}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(match.date).toLocaleDateString()}</span>
                    <Clock className="w-4 h-4 ml-2" />
                    <span>{match.time}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <Link to={`/teams/${match.homeTeam.toLowerCase()}`} className="hover:text-primary transition-colors">
                    <span className="font-semibold text-lg">{match.homeTeam}</span>
                  </Link>
                  {match.status === 'completed' && match.homeScore !== undefined && (
                    <span className="text-2xl font-bold mx-4">{match.homeScore}</span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <Link to={`/teams/${match.awayTeam.toLowerCase()}`} className="hover:text-primary transition-colors">
                    <span className="font-semibold text-lg">{match.awayTeam}</span>
                  </Link>
                  {match.status === 'completed' && match.awayScore !== undefined && (
                    <span className="text-2xl font-bold mx-4">{match.awayScore}</span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3">
                  <MapPin className="w-4 h-4" />
                  <span>{match.venue}</span>
                </div>
              </div>

              {match.status === 'completed' && match.stats && (
                <Link 
                  to={`/championships/${competitionId}/match/${match.id}`}
                  className="text-primary hover:underline text-sm font-medium"
                >
                  View Match Stats →
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FixturesSchedule;
