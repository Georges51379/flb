import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Trophy, Users, Target, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-basketball.jpg";
import teamCelebration from "@/assets/team-celebration.jpg";
import youthProgram from "@/assets/youth-program.jpg";
import achievements from "@/assets/achievements.jpg";

const Home = () => {
  const [counters, setCounters] = useState({
    championships: 0,
    medals: 0,
    players: 0,
  });

  useEffect(() => {
    const duration = 2000;
    const targets = { championships: 45, medals: 120, players: 500 };
    const increment = {
      championships: targets.championships / (duration / 50),
      medals: targets.medals / (duration / 50),
      players: targets.players / (duration / 50),
    };

    const timer = setInterval(() => {
      setCounters((prev) => {
        const newValues = {
          championships: Math.min(prev.championships + increment.championships, targets.championships),
          medals: Math.min(prev.medals + increment.medals, targets.medals),
          players: Math.min(prev.players + increment.players, targets.players),
        };

        if (
          newValues.championships >= targets.championships &&
          newValues.medals >= targets.medals &&
          newValues.players >= targets.players
        ) {
          clearInterval(timer);
        }

        return newValues;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const teams = [
    { category: "Men's First Team", path: "/national-teams/men-first" },
    { category: "Women's First Team", path: "/national-teams/women-first" },
    { category: "Men's U18", path: "/national-teams/men-u18" },
    { category: "Women's U18", path: "/national-teams/women-u18" },
    { category: "Men's U16", path: "/national-teams/men-u16" },
    { category: "Women's U16", path: "/national-teams/women-u16" },
  ];

  const futurePlans = [
    {
      icon: Users,
      title: "Youth Development",
      description: "Expanding training programs across Lebanon to discover and nurture young talent",
    },
    {
      icon: Trophy,
      title: "International Competitions",
      description: "Increasing participation in regional and international tournaments",
    },
    {
      icon: Target,
      title: "Infrastructure",
      description: "Building world-class training facilities and basketball academies",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
            Lebanese Basketball Federation
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Building excellence through passion, dedication, and the love of the game
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="hero">
              <Link to="/about">
                Discover Our Story <ChevronRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="accent">
              <Link to="/national-teams">View Teams</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold mb-6">About FLB</h2>
              <p className="text-muted-foreground mb-4 text-lg">
                The Lebanese Basketball Federation (FLB) is the governing body for basketball in
                Lebanon, dedicated to promoting and developing the sport at all levels across the
                nation.
              </p>
              <p className="text-muted-foreground mb-6 text-lg">
                With a rich history spanning decades, we've cultivated world-class talent and
                achieved remarkable success on the international stage, making Lebanon a respected
                name in basketball.
              </p>
              <Button asChild variant="hero">
                <Link to="/about">
                  Learn More <ChevronRight className="ml-2" />
                </Link>
              </Button>
            </div>
            <div className="animate-scale-in">
              <img
                src={teamCelebration}
                alt="Lebanese basketball team celebrating victory"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Counter */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover-lift">
              <CardContent className="pt-8 pb-8">
                <Trophy className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-5xl font-bold mb-2 text-primary animate-counter">
                  {Math.floor(counters.championships)}+
                </div>
                <p className="text-muted-foreground text-lg">Championships Won</p>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="pt-8 pb-8">
                <img src={achievements} alt="Basketball medals and trophies" className="h-12 w-12 mx-auto mb-4 object-cover rounded" />
                <div className="text-5xl font-bold mb-2 text-secondary animate-counter">
                  {Math.floor(counters.medals)}+
                </div>
                <p className="text-muted-foreground text-lg">International Medals</p>
              </CardContent>
            </Card>
            <Card className="text-center hover-lift">
              <CardContent className="pt-8 pb-8">
                <Users className="h-12 w-12 mx-auto mb-4 text-accent" />
                <div className="text-5xl font-bold mb-2 text-accent animate-counter">
                  {Math.floor(counters.players)}+
                </div>
                <p className="text-muted-foreground text-lg">Registered Players</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* National Teams */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">National Teams</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
            Representing Lebanon with pride across all age groups and categories
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team, index) => (
              <Card
                key={index}
                className="hover-lift cursor-pointer group"
              >
                <CardContent className="pt-6 pb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {team.category}
                      </h3>
                      <Button asChild variant="ghost" size="sm">
                        <Link to={team.path}>
                          View Team <ChevronRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                    <Users className="h-12 w-12 text-primary opacity-50" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="hero">
              <Link to="/national-teams">
                Explore All Teams <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Championships Preview */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Calendar className="h-16 w-16 text-primary mb-6" />
              <h2 className="text-4xl font-bold mb-6">Championships</h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Follow the action across all Lebanese basketball leagues and divisions. From
                Division 1 powerhouses to emerging teams in lower divisions, experience the
                passion and competition that defines Lebanese basketball.
              </p>
              <Button asChild size="lg" variant="hero">
                <Link to="/championships">
                  View All Championships <ChevronRight className="ml-2" />
                </Link>
              </Button>
            </div>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4">Upcoming Events</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 pb-4 border-b border-border">
                    <div className="bg-primary text-primary-foreground rounded p-3 text-center">
                      <div className="text-2xl font-bold">15</div>
                      <div className="text-xs">DEC</div>
                    </div>
                    <div>
                      <h4 className="font-semibold">Division 1 Final</h4>
                      <p className="text-sm text-muted-foreground">Riyadi vs Sagesse</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 pb-4 border-b border-border">
                    <div className="bg-secondary text-secondary-foreground rounded p-3 text-center">
                      <div className="text-2xl font-bold">20</div>
                      <div className="text-xs">DEC</div>
                    </div>
                    <div>
                      <h4 className="font-semibold">National Cup Semi-Final</h4>
                      <p className="text-sm text-muted-foreground">Hoops vs Beirut</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Future Plans</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
            Building tomorrow's champions today through strategic development and investment
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {futurePlans.map((plan, index) => (
              <Card key={index} className="hover-lift text-center">
                <CardContent className="pt-8 pb-8">
                  <plan.icon className="h-16 w-16 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-3">{plan.title}</h3>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <img
              src={youthProgram}
              alt="Youth basketball training program"
              className="rounded-lg shadow-2xl w-full max-w-4xl mx-auto"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Join the Lebanese Basketball Community</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Stay updated with the latest news, events, and developments in Lebanese basketball
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
