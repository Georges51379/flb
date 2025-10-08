import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

interface StatsFilterProps {
  nationality: 'all' | 'lebanese' | 'foreign';
  setNationality: (value: 'all' | 'lebanese' | 'foreign') => void;
  team: string;
  setTeam: (value: string) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const StatsFilter = ({ nationality, setNationality, team, setTeam, searchTerm, setSearchTerm }: StatsFilterProps) => {
  const teams = ['All Teams', 'Al Riyadi', 'Sagesse', 'Hoops', 'Champville', 'Beirut', 'Byblos'];

  return (
    <div className="space-y-4 mb-8">
      <Tabs value={nationality} onValueChange={(v) => setNationality(v as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Players</TabsTrigger>
          <TabsTrigger value="lebanese">Lebanese</TabsTrigger>
          <TabsTrigger value="foreign">Foreign</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select value={team} onValueChange={setTeam}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by Team" />
          </SelectTrigger>
          <SelectContent>
            {teams.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          placeholder="Search player name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default StatsFilter;
