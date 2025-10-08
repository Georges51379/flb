import { Card, CardContent } from "@/components/ui/card";
import { Coach } from "@/data/teams";
import { User } from "lucide-react";

interface ManagementInfoProps {
  coaches: Coach[];
  management: Coach[];
}

const ManagementInfo = ({ coaches, management }: ManagementInfoProps) => {
  return (
    <div className="space-y-8">
      {/* Coaching Staff */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Coaching Staff</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coaches.map((coach, index) => (
            <Card key={index} className="hover-lift">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    {coach.photo ? (
                      <img src={coach.photo} alt={coach.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <User className="w-8 h-8 text-primary" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{coach.name}</h4>
                    <p className="text-sm text-muted-foreground">{coach.role}</p>
                    {coach.bio && <p className="text-xs text-muted-foreground mt-1">{coach.bio}</p>}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Management */}
      {management.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold mb-4">Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {management.map((person, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="pt-6 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{person.name}</h4>
                      <p className="text-sm text-muted-foreground">{person.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagementInfo;
