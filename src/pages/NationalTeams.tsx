import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import { Link } from "react-router-dom";

const NationalTeams = () => {
  const menTeams = [
    { name: "Men's First Team", id: "men-first" },
    { name: "Men's U18", id: "men-u18" },
    { name: "Men's U16", id: "men-u16" },
    { name: "Men's U14", id: "men-u14" },
    { name: "Men's U12", id: "men-u12" },
  ];

  const womenTeams = [
    { name: "Women's First Team", id: "women-first" },
    { name: "Women's U18", id: "women-u18" },
    { name: "Women's U16", id: "women-u16" },
    { name: "Women's U14", id: "women-u14" },
    { name: "Women's U12", id: "women-u12" },
  ];

  return (
    <div className="min-h-screen pt-32 px-4 pb-20">
      <div className="container mx-auto">
        <h1 className="text-5xl font-bold mb-4 text-center gradient-text animate-fade-in">
          National Teams
        </h1>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
          Meet the athletes representing Lebanon with pride and excellence across all categories
        </p>

        {/* Men's Teams */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Men's Teams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menTeams.map((team) => (
              <Link key={team.id} to={`/national-teams/${team.id}`}>
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <Users className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{team.name}</h3>
                    <p className="text-sm text-muted-foreground">Click to view roster and stats</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Women's Teams */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Women's Teams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {womenTeams.map((team) => (
              <Link key={team.id} to={`/national-teams/${team.id}`}>
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <Users className="h-12 w-12 text-secondary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{team.name}</h3>
                    <p className="text-sm text-muted-foreground">Click to view roster and stats</p>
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

export default NationalTeams;
