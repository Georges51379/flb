import { useParams, Link } from "react-router-dom";
import { nationalTeams } from "@/data/teams";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PlayerRoster from "@/components/PlayerRoster";
import TeamAchievements from "@/components/TeamAchievements";
import ManagementInfo from "@/components/ManagementInfo";
import { ArrowLeft, Calendar } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const TeamDetail = () => {
  const { teamId } = useParams();
  const team = nationalTeams.find(t => t.id === teamId);

  if (!team) {
    return (
      <div className="min-h-screen pt-32 px-4 pb-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Team Not Found</h1>
          <Link to="/national-teams">
            <Button>Back to National Teams</Button>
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
                <Link to="/national-teams">National Teams</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{team.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link to="/national-teams">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to National Teams
          </Button>
        </Link>

        {/* Team Header */}
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-5xl font-bold gradient-text">{team.name}</h1>
            <span className="text-xl text-muted-foreground">({team.category})</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl">{team.description}</p>
          {team.founded && (
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <Calendar className="w-4 h-4" />
              <span>Founded: {team.founded}</span>
            </div>
          )}
        </div>

        {/* History Section */}
        <section className="mb-12">
          <Card className="hover-lift">
            <CardContent className="pt-8 pb-8">
              <h2 className="text-3xl font-bold mb-4">History</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">{team.history}</p>
            </CardContent>
          </Card>
        </section>

        {/* Current Roster */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Current Roster</h2>
          <Card>
            <CardContent className="pt-6 pb-6">
              <PlayerRoster players={team.players} />
            </CardContent>
          </Card>
        </section>

        {/* Coaching Staff & Management */}
        <section className="mb-12">
          <ManagementInfo coaches={team.coaches} management={team.management} />
        </section>

        {/* Achievements */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Achievements</h2>
          <TeamAchievements achievements={team.achievements} />
        </section>
      </div>
    </div>
  );
};

export default TeamDetail;
