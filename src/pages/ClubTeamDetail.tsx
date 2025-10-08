import { useParams, Link } from "react-router-dom";
import { clubTeams } from "@/data/clubs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PlayerRoster from "@/components/PlayerRoster";
import ManagementInfo from "@/components/ManagementInfo";
import { ArrowLeft, MapPin, Trophy, TrendingUp } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const ClubTeamDetail = () => {
  const { teamId } = useParams();
  const team = clubTeams.find(t => t.id === teamId);

  if (!team) {
    return (
      <div className="min-h-screen pt-32 px-4 pb-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Team Not Found</h1>
          <Link to="/championships">
            <Button>Back to Championships</Button>
          </Link>
        </div>
      </div>
    );
  }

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
              <BreadcrumbPage>{team.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link to="/championships">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Championships
          </Button>
        </Link>

        {/* Team Header */}
        <div className="mb-12 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-5xl font-bold gradient-text mb-2">{team.fullName}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <Badge>Division {team.division}</Badge>
                <span className="text-muted-foreground">Founded: {team.founded}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <MapPin className="w-4 h-4" />
            <span>{team.arena} (Capacity: {team.arenaCapacity.toLocaleString()})</span>
          </div>
        </div>

        {/* Team Overview */}
        <section className="mb-12">
          <Card className="hover-lift">
            <CardContent className="pt-8 pb-8">
              <h2 className="text-3xl font-bold mb-4">Club History</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">{team.history}</p>
            </CardContent>
          </Card>
        </section>

        {/* Season Stats */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Current Season Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card>
              <CardContent className="pt-6 pb-6 text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-primary" />
                <div className="text-3xl font-bold">{team.seasonStats.played}</div>
                <div className="text-sm text-muted-foreground">Games Played</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 text-center">
                <div className="text-3xl font-bold text-green-600">{team.seasonStats.won}</div>
                <div className="text-sm text-muted-foreground">Wins</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 text-center">
                <div className="text-3xl font-bold text-red-600">{team.seasonStats.lost}</div>
                <div className="text-sm text-muted-foreground">Losses</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 text-center">
                <div className="text-3xl font-bold">{(team.seasonStats.pointsFor / team.seasonStats.played).toFixed(1)}</div>
                <div className="text-sm text-muted-foreground">PPG</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 text-center">
                <div className="text-3xl font-bold">{(team.seasonStats.pointsAgainst / team.seasonStats.played).toFixed(1)}</div>
                <div className="text-sm text-muted-foreground">Opp PPG</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Championships */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Championships ({team.championships.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {team.championships.map((championship, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="pt-6 pb-6">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-10 h-10 text-primary" />
                    <div>
                      <div className="font-bold text-lg">{championship.year}</div>
                      <div className="text-sm text-muted-foreground">{championship.title}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Current Roster */}
        {team.currentRoster.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Current Roster</h2>
            <Card>
              <CardContent className="pt-6 pb-6">
                <PlayerRoster players={team.currentRoster} />
              </CardContent>
            </Card>
          </section>
        )}

        {/* Coaching Staff & Management */}
        <section>
          <ManagementInfo coaches={team.coaches} management={team.management} />
        </section>
      </div>
    </div>
  );
};

export default ClubTeamDetail;
