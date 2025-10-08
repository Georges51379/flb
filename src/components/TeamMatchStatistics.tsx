import { TeamMatchStats } from "@/data/championships";
import { Progress } from "@/components/ui/progress";

interface TeamMatchStatisticsProps {
  homeStats: TeamMatchStats;
  awayStats: TeamMatchStats;
  homeTeam: string;
  awayTeam: string;
}

const TeamMatchStatistics = ({ homeStats, awayStats, homeTeam, awayTeam }: TeamMatchStatisticsProps) => {
  const calculatePercentage = (made: number, attempted: number) => {
    if (attempted === 0) return 0;
    return ((made / attempted) * 100).toFixed(1);
  };

  const StatRow = ({ 
    label, 
    homeValue, 
    awayValue, 
    isPercentage = false 
  }: { 
    label: string; 
    homeValue: number | string; 
    awayValue: number | string;
    isPercentage?: boolean;
  }) => {
    const homeNum = typeof homeValue === 'string' ? parseFloat(homeValue) : homeValue;
    const awayNum = typeof awayValue === 'string' ? parseFloat(awayValue) : awayValue;
    const total = homeNum + awayNum;
    const homePercent = total > 0 ? (homeNum / total) * 100 : 50;

    return (
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-primary">{homeValue}{isPercentage ? '%' : ''}</span>
          <span className="text-sm text-muted-foreground font-medium">{label}</span>
          <span className="font-semibold text-secondary">{awayValue}{isPercentage ? '%' : ''}</span>
        </div>
        <div className="relative h-3 bg-muted rounded-full overflow-hidden">
          <div 
            className="absolute left-0 h-full bg-primary rounded-full transition-all"
            style={{ width: `${homePercent}%` }}
          />
          <div 
            className="absolute right-0 h-full bg-secondary rounded-full transition-all"
            style={{ width: `${100 - homePercent}%` }}
          />
        </div>
      </div>
    );
  };

  const fgHomePercent = calculatePercentage(homeStats.fieldGoals.made, homeStats.fieldGoals.attempted);
  const fgAwayPercent = calculatePercentage(awayStats.fieldGoals.made, awayStats.fieldGoals.attempted);
  
  const tpHomePercent = calculatePercentage(homeStats.threePointers.made, homeStats.threePointers.attempted);
  const tpAwayPercent = calculatePercentage(awayStats.threePointers.made, awayStats.threePointers.attempted);
  
  const ftHomePercent = calculatePercentage(homeStats.freeThrows.made, homeStats.freeThrows.attempted);
  const ftAwayPercent = calculatePercentage(awayStats.freeThrows.made, awayStats.freeThrows.attempted);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold text-primary">{homeTeam}</h3>
        <h3 className="text-xl font-bold text-secondary">{awayTeam}</h3>
      </div>

      <StatRow 
        label="Field Goal %" 
        homeValue={fgHomePercent}
        awayValue={fgAwayPercent}
        isPercentage 
      />
      
      <StatRow 
        label={`Field Goals (${homeStats.fieldGoals.made}/${homeStats.fieldGoals.attempted} - ${awayStats.fieldGoals.made}/${awayStats.fieldGoals.attempted})`}
        homeValue={homeStats.fieldGoals.made}
        awayValue={awayStats.fieldGoals.made}
      />

      <StatRow 
        label="3-Point %" 
        homeValue={tpHomePercent}
        awayValue={tpAwayPercent}
        isPercentage 
      />

      <StatRow 
        label={`3-Pointers (${homeStats.threePointers.made}/${homeStats.threePointers.attempted} - ${awayStats.threePointers.made}/${awayStats.threePointers.attempted})`}
        homeValue={homeStats.threePointers.made}
        awayValue={awayStats.threePointers.made}
      />

      <StatRow 
        label="Free Throw %" 
        homeValue={ftHomePercent}
        awayValue={ftAwayPercent}
        isPercentage 
      />

      <StatRow 
        label={`Free Throws (${homeStats.freeThrows.made}/${homeStats.freeThrows.attempted} - ${awayStats.freeThrows.made}/${awayStats.freeThrows.attempted})`}
        homeValue={homeStats.freeThrows.made}
        awayValue={awayStats.freeThrows.made}
      />

      <StatRow label="Rebounds" homeValue={homeStats.rebounds} awayValue={awayStats.rebounds} />
      <StatRow label="Assists" homeValue={homeStats.assists} awayValue={awayStats.assists} />
      <StatRow label="Steals" homeValue={homeStats.steals} awayValue={awayStats.steals} />
      <StatRow label="Blocks" homeValue={homeStats.blocks} awayValue={awayStats.blocks} />
      <StatRow label="Turnovers" homeValue={homeStats.turnovers} awayValue={awayStats.turnovers} />
      <StatRow label="Fouls" homeValue={homeStats.fouls} awayValue={awayStats.fouls} />
    </div>
  );
};

export default TeamMatchStatistics;
