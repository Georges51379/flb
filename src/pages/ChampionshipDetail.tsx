import { useParams, Link } from "react-router-dom";
import { competitions } from "@/data/championships";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FixturesSchedule from "@/components/FixturesSchedule";
import LeagueStandings from "@/components/LeagueStandings";
import { ArrowLeft, Trophy } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const ChampionshipDetail = () => {
  const { competitionId } = useParams();
  const competition = competitions.find(c => c.id === competitionId);

  if (!competition) {
    return (
      <div className="min-h-screen pt-32 px-4 pb-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Competition Not Found</h1>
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
              <BreadcrumbPage>{competition.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link to="/championships">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Championships
          </Button>
        </Link>

        {/* Competition Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 gradient-text">{competition.name}</h1>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge>Season {competition.season}</Badge>
            <Badge variant="outline">Division {competition.division}</Badge>
            <Badge variant="secondary">{competition.type.toUpperCase()}</Badge>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl">{competition.description}</p>
          <p className="text-muted-foreground mt-2">Format: {competition.format}</p>
          
          {competition.currentChampion && (
            <Card className="mt-6 max-w-md hover-lift">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Current Champion</div>
                    <div className="text-xl font-bold">{competition.currentChampion}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Tabs for Standings and Fixtures */}
        <Tabs defaultValue={competition.standings ? "standings" : "fixtures"} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            {competition.standings && <TabsTrigger value="standings">Standings</TabsTrigger>}
            <TabsTrigger value="fixtures">Fixtures & Results</TabsTrigger>
          </TabsList>

          {competition.standings && (
            <TabsContent value="standings">
              <Card>
                <CardContent className="pt-6 pb-6">
                  <LeagueStandings standings={competition.standings} />
                </CardContent>
              </Card>
            </TabsContent>
          )}

          <TabsContent value="fixtures">
            <FixturesSchedule matches={competition.matches} competitionId={competition.id} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ChampionshipDetail;
