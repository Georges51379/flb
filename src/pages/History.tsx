import { Card, CardContent } from "@/components/ui/card";
import { Award, Target, HandMetal, TrendingUp, Crosshair } from "lucide-react";
import { Link } from "react-router-dom";

const History = () => {
  return (
    <div className="min-h-screen pt-32 px-4 pb-20">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold mb-4 text-center gradient-text animate-fade-in">
          History of Lebanese Basketball
        </h1>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
          A rich legacy of excellence, passion, and achievement
        </p>

        <div className="space-y-12">
          <Card className="hover-lift">
            <CardContent className="pt-8 pb-8">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h2 className="text-3xl font-bold mb-4">Our Legacy</h2>
              <p className="text-muted-foreground text-lg">
                Lebanese basketball has a proud tradition spanning decades, producing world-class
                players and achieving remarkable success on the international stage. From our
                founding to present day, we've remained committed to excellence and the
                development of the sport.
              </p>
            </CardContent>
          </Card>

          <section>
            <h2 className="text-3xl font-bold mb-8">Statistical Leaders</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link to="/history/scorers">
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <Target className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Best Scorers</h3>
                    <p className="text-sm text-muted-foreground">View all-time leading scorers</p>
                  </CardContent>
                </Card>
              </Link>
              
              <Link to="/history/assisters">
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <HandMetal className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Best Assisters</h3>
                    <p className="text-sm text-muted-foreground">View all-time assist leaders</p>
                  </CardContent>
                </Card>
              </Link>
              
              <Link to="/history/rebounders">
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <TrendingUp className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Best Rebounders</h3>
                    <p className="text-sm text-muted-foreground">View all-time rebounding leaders</p>
                  </CardContent>
                </Card>
              </Link>
              
              <Link to="/history/blockers">
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <Award className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Best Shot Blockers</h3>
                    <p className="text-sm text-muted-foreground">View all-time shot blocking leaders</p>
                  </CardContent>
                </Card>
              </Link>
              
              <Link to="/history/three-pointers">
                <Card className="hover-lift cursor-pointer">
                  <CardContent className="pt-6 pb-6">
                    <Crosshair className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Best 3-Point Shooters</h3>
                    <p className="text-sm text-muted-foreground">View all-time three-point leaders</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default History;
