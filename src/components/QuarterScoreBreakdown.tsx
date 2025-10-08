import { Card, CardContent } from "@/components/ui/card";

interface QuarterScoreBreakdownProps {
  quarterScores: {
    q1: { home: number; away: number };
    q2: { home: number; away: number };
    q3: { home: number; away: number };
    q4: { home: number; away: number };
  };
  homeTeam: string;
  awayTeam: string;
}

const QuarterScoreBreakdown = ({ quarterScores, homeTeam, awayTeam }: QuarterScoreBreakdownProps) => {
  const quarters = [
    { label: 'Q1', data: quarterScores.q1 },
    { label: 'Q2', data: quarterScores.q2 },
    { label: 'Q3', data: quarterScores.q3 },
    { label: 'Q4', data: quarterScores.q4 },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-4 text-center font-semibold mb-2">
        <div className="text-left">Team</div>
        <div>Q1</div>
        <div>Q2</div>
        <div>Q3</div>
        <div>Q4</div>
      </div>

      <Card className="bg-primary/5">
        <CardContent className="pt-4 pb-4">
          <div className="grid grid-cols-5 gap-4 text-center items-center">
            <div className="text-left font-bold">{homeTeam}</div>
            <div className="text-xl font-bold">{quarterScores.q1.home}</div>
            <div className="text-xl font-bold">{quarterScores.q2.home}</div>
            <div className="text-xl font-bold">{quarterScores.q3.home}</div>
            <div className="text-xl font-bold">{quarterScores.q4.home}</div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary/5">
        <CardContent className="pt-4 pb-4">
          <div className="grid grid-cols-5 gap-4 text-center items-center">
            <div className="text-left font-bold">{awayTeam}</div>
            <div className="text-xl font-bold">{quarterScores.q1.away}</div>
            <div className="text-xl font-bold">{quarterScores.q2.away}</div>
            <div className="text-xl font-bold">{quarterScores.q3.away}</div>
            <div className="text-xl font-bold">{quarterScores.q4.away}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuarterScoreBreakdown;
