import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sponsor } from "@/data/sponsors";
import { Building2 } from "lucide-react";

interface SponsorCardProps {
  sponsor: Sponsor;
}

const SponsorCard = ({ sponsor }: SponsorCardProps) => {
  const tierColors = {
    platinum: 'bg-gradient-to-br from-slate-200 to-slate-400 dark:from-slate-700 dark:to-slate-500',
    gold: 'bg-gradient-to-br from-yellow-200 to-yellow-400 dark:from-yellow-600 dark:to-yellow-500',
    silver: 'bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-500',
    bronze: 'bg-gradient-to-br from-orange-300 to-orange-400 dark:from-orange-700 dark:to-orange-600'
  };

  return (
    <Card className="hover-lift">
      <CardContent className="pt-6 pb-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`w-24 h-24 rounded-full ${tierColors[sponsor.tier]} flex items-center justify-center`}>
            {sponsor.logo ? (
              <img src={sponsor.logo} alt={sponsor.name} className="w-20 h-20 object-contain" />
            ) : (
              <Building2 className="w-12 h-12 text-white" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">{sponsor.name}</h3>
            <Badge variant="outline" className="mb-2">{sponsor.tier.toUpperCase()}</Badge>
            <p className="text-sm text-muted-foreground">{sponsor.description}</p>
            <p className="text-xs text-muted-foreground mt-2">Partner since {sponsor.since}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SponsorCard;
