import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { leaderboard, rewards } from '@/lib/data';
import { Award, Box, CheckCircle, Feather, Gem, Heart, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

const iconMap: { [key: string]: LucideIcon } = {
  Feather,
  Box,
  CheckCircle,
  Heart,
  Award
};

export default function RewardsPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
          Rewards & Leaderboard
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
          See how you stack up against other creators and earn badges for your onchain activity.
        </p>
      </div>

      {/* Badges Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4 font-headline">Your Badges</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {rewards.map((reward) => {
            const Icon = iconMap[reward.icon] || Award;
            return (
              <Card key={reward.id} className={cn("transition-all", !reward.unlocked && "opacity-50 grayscale")}>
                <CardContent className="p-6 text-center">
                  <div className={cn("mx-auto h-16 w-16 mb-4 flex items-center justify-center rounded-full", reward.unlocked ? "bg-primary/10 text-primary" : "bg-muted")}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold">{reward.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{reward.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      
      {/* Leaderboard Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4 font-headline flex items-center"><Trophy className="mr-3 h-6 w-6 text-amber-500"/> Top Verified Creators</h2>
        <Card>
            <CardContent className="p-0">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[80px]">Rank</TableHead>
                    <TableHead>Creator</TableHead>
                    <TableHead className="text-right">Total Mints</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {leaderboard.map((entry) => (
                    <TableRow key={entry.rank}>
                        <TableCell className="font-medium text-lg">
                           <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                             {entry.rank <= 3 ? 
                               <Trophy className={cn("h-6 w-6", 
                                 entry.rank === 1 && "text-amber-400",
                                 entry.rank === 2 && "text-slate-400",
                                 entry.rank === 3 && "text-amber-700"
                               )} /> :
                               <span>{entry.rank}</span>
                             }
                           </div>
                        </TableCell>
                        <TableCell>
                        <div className="flex items-center space-x-3">
                            <Avatar>
                            <AvatarImage src={entry.user.avatarUrl} alt={entry.user.username} />
                            <AvatarFallback>{entry.user.username.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{entry.user.username}</span>
                        </div>
                        </TableCell>
                        <TableCell className="text-right font-mono flex items-center justify-end gap-2">
                           <Gem className="w-4 h-4 text-muted-foreground"/> {entry.mints}
                        </TableCell>
                        <TableCell className="text-right font-semibold">{entry.points.toLocaleString()}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
