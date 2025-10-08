import { Card, CardContent } from "@/components/ui/card";
import { Achievement } from "@/data/teams";
import { Trophy } from "lucide-react";

interface TeamAchievementsProps {
  achievements: Achievement[];
}

const TeamAchievements = ({ achievements }: TeamAchievementsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {achievements.map((achievement, index) => (
        <Card key={index} className="hover-lift">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">{achievement.year}</div>
                <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default TeamAchievements;
