import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { historicalPlayers } from "@/data/players";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StatsFilter from "@/components/StatsFilter";
import PlayerStatsTable from "@/components/PlayerStatsTable";
import { ArrowLeft } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const categoryTitles = {
  scorers: { title: 'Best Scorers', category: 'scorer' },
  assisters: { title: 'Best Assisters', category: 'assister' },
  rebounders: { title: 'Best Rebounders', category: 'rebounder' },
  blockers: { title: 'Best Shot Blockers', category: 'blocker' },
  'three-pointers': { title: 'Best 3-Point Shooters', category: 'three-pointer' }
};

const PlayerStatsCategory = () => {
  const { category } = useParams();
  const [nationality, setNationality] = useState<'all' | 'lebanese' | 'foreign'>('all');
  const [team, setTeam] = useState('All Teams');
  const [searchTerm, setSearchTerm] = useState('');

  const categoryInfo = categoryTitles[category as keyof typeof categoryTitles];

  if (!categoryInfo) {
    return (
      <div className="min-h-screen pt-32 px-4 pb-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <Link to="/history">
            <Button>Back to History</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Filter players
  let filteredPlayers = historicalPlayers.filter(p => p.category === categoryInfo.category);

  if (nationality !== 'all') {
    filteredPlayers = filteredPlayers.filter(p => p.nationality === nationality);
  }

  if (team !== 'All Teams') {
    filteredPlayers = filteredPlayers.filter(p => 
      p.team.toLowerCase().includes(team.toLowerCase())
    );
  }

  if (searchTerm) {
    filteredPlayers = filteredPlayers.filter(p =>
      p.playerName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Sort by total stats
  filteredPlayers.sort((a, b) => b.stats.total - a.stats.total);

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
                <Link to="/history">History</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{categoryInfo.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Link to="/history">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to History
          </Button>
        </Link>

        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 gradient-text">{categoryInfo.title}</h1>
          <p className="text-xl text-muted-foreground">
            All-time leaders in Lebanese basketball history
          </p>
        </div>

        {/* Filters */}
        <StatsFilter
          nationality={nationality}
          setNationality={setNationality}
          team={team}
          setTeam={setTeam}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Stats Table */}
        <Card>
          <CardContent className="pt-6 pb-6">
            {filteredPlayers.length > 0 ? (
              <PlayerStatsTable players={filteredPlayers} category={categoryInfo.category} />
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No players found matching your filters</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PlayerStatsCategory;
