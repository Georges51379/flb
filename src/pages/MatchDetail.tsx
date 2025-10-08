import { useParams, Link } from "react-router-dom";
import { competitions } from "@/data/championships";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, MapPin, Trophy } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import QuarterScoreBreakdown from "@/components/QuarterScoreBreakdown";
import TeamMatchStatistics from "@/components/TeamMatchStatistics";
import MatchLineups from "@/components/MatchLineups";

const MatchDetail = () => {
  const { competitionId, matchId } = useParams();
  const competition = competitions.find(c => c.id === competitionId);
  const match = competition?.matches.find(m => m.id === matchId);

  if (!competition || !match) {
    return (
      <div className="min-h-screen pt-32 px-4 pb-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Match Not Found</h1>
          <Link to="/championships">
            <Button>Back to Championships</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getTopPerformers = () => {
    if (!match.lineups) return null;

    const allHomePlayers = [...match.lineups.homeTeam.starters, ...match.lineups.homeTeam.bench];
    const allAwayPlayers = [...match.lineups.awayTeam.starters, ...match.lineups.awayTeam.bench];

    const topHomeScorer = allHomePlayers.reduce((prev, current) => 
      prev.points > current.points ? prev : current
    );
    const topAwayScorer = allAwayPlayers.reduce((prev, current) => 
      prev.points > current.points ? prev : current
    );

    return { home: topHomeScorer, away: topAwayScorer };
  };

  const topPerformers = getTopPerformers();

  return (
    <div className="min-h-screen pt-32 px-4 pb-20">
      <div className="container mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/championships">Championships</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={`/championships/${competitionId}`}>{competition.name}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Match Details</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link to={`/championships/${competitionId}`}>
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {competition.name}
          </Button>
        </Link>

        {/* Match Header */}
        <Card className="mb-8 animate-fade-in">
          <CardContent className="pt-8 pb-8">
            <div className="text-center mb-6">
              <Badge className="mb-4">{competition.name}</Badge>
              <div className="flex items-center justify-center gap-3 text-muted-foreground mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(match.date)} at {match.time}</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{match.venue}</span>
              </div>
            </div>

            {/* Score Display */}
            <div className="flex items-center justify-center gap-8 md:gap-16">
              <div className="text-center flex-1 max-w-xs">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">{match.homeTeam}</h2>
                {match.homeScore !== undefined && (
                  <div className="text-5xl md:text-6xl font-bold text-primary">{match.homeScore}</div>
                )}
              </div>

              <div className="text-2xl font-bold text-muted-foreground">VS</div>

              <div className="text-center flex-1 max-w-xs">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">{match.awayTeam}</h2>
                {match.awayScore !== undefined && (
                  <div className="text-5xl md:text-6xl font-bold text-secondary">{match.awayScore}</div>
                )}
              </div>
            </div>

            {match.status === 'completed' && (
              <div className="text-center mt-6">
                <Badge variant="secondary">Final</Badge>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Performers */}
        {topPerformers && (
          <Card className="mb-8">
            <CardContent className="pt-6 pb-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold">Top Performers</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-primary/5 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">{match.homeTeam}</div>
                  <div className="font-bold text-xl mb-2">
                    #{topPerformers.home.jerseyNumber} {topPerformers.home.name}
                  </div>
                  <div className="text-3xl font-bold text-primary">{topPerformers.home.points} PTS</div>
                  <div className="text-sm text-muted-foreground mt-2">
                    {topPerformers.home.rebounds} REB • {topPerformers.home.assists} AST
                  </div>
                </div>
                <div className="bg-secondary/5 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">{match.awayTeam}</div>
                  <div className="font-bold text-xl mb-2">
                    #{topPerformers.away.jerseyNumber} {topPerformers.away.name}
                  </div>
                  <div className="text-3xl font-bold text-secondary">{topPerformers.away.points} PTS</div>
                  <div className="text-sm text-muted-foreground mt-2">
                    {topPerformers.away.rebounds} REB • {topPerformers.away.assists} AST
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quarter Scores */}
        {match.quarterScores && (
          <Card className="mb-8">
            <CardContent className="pt-6 pb-6">
              <h3 className="text-2xl font-bold mb-6">Quarter Breakdown</h3>
              <QuarterScoreBreakdown 
                quarterScores={match.quarterScores}
                homeTeam={match.homeTeam}
                awayTeam={match.awayTeam}
              />
            </CardContent>
          </Card>
        )}

        {/* Tabs for Stats and Lineups */}
        <Tabs defaultValue="lineups" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            {match.lineups && <TabsTrigger value="lineups">Lineups</TabsTrigger>}
            {match.stats && <TabsTrigger value="stats">Team Statistics</TabsTrigger>}
          </TabsList>

          {match.lineups && (
            <TabsContent value="lineups">
              <MatchLineups 
                lineups={match.lineups}
                homeTeam={match.homeTeam}
                awayTeam={match.awayTeam}
              />
            </TabsContent>
          )}

          {match.stats && (
            <TabsContent value="stats">
              <Card>
                <CardContent className="pt-6 pb-6">
                  <TeamMatchStatistics 
                    homeStats={match.stats.homeTeam}
                    awayStats={match.stats.awayTeam}
                    homeTeam={match.homeTeam}
                    awayTeam={match.awayTeam}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default MatchDetail;
