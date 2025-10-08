import { Card, CardContent } from "@/components/ui/card";
import { SponsorshipTier } from "@/data/sponsors";
import { Check } from "lucide-react";

interface SponsorshipTiersProps {
  tiers: SponsorshipTier[];
}

const SponsorshipTiers = ({ tiers }: SponsorshipTiersProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {tiers.map((tier) => (
        <Card key={tier.tier} className="hover-lift">
          <CardContent className="pt-6 pb-6">
            <div className="text-center mb-4">
              <div 
                className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: tier.color }}
              />
              <h3 className="text-2xl font-bold mb-2 capitalize">{tier.tier}</h3>
              <p className="text-lg font-semibold text-muted-foreground">{tier.price}</p>
            </div>
            <ul className="space-y-2">
              {tier.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SponsorshipTiers;
