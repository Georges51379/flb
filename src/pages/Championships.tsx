import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { competitions } from "@/data/championships";

const Championships = () => {
  const majorTeams = [
    "Riyadi", "Sagesse", "Hoops", "Beirut", "Homentmen", "Maristes", "Byblos", "Champville"
  ];

  return (
    <div className="min-h-screen pt-32 px-4 pb-20">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold mb-4 text-center gradient-text animate-fade-in">
          Championships
        </h1>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
          Follow the competition across all divisions and tournaments
        </p>

        {/* Competitions */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Current Competitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitions.map((competition) => (
              <Link key={competition.id} to={`/championships/${competition.id}`}>
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <div className="flex items-start gap-4">
                      <Trophy className="h-12 w-12 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{competition.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{competition.description}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Season: {competition.season}</span>
                        </div>
                        {competition.currentChampion && (
                          <p className="text-sm text-primary font-semibold mt-2">
                            Champion: {competition.currentChampion}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Major Teams */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Major Teams</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {majorTeams.map((team) => (
              <Link key={team} to={`/teams/${team.toLowerCase()}`}>
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6 text-center">
                    <h3 className="text-lg font-semibold">{team}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Championships;
