import { Input } from '@/components/ui/input';
import { Search, Flame, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { NftCard } from '@/components/shared/nft-card';
import { nftPosts, users } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const categories = ['All', 'Motivation', 'Tech', 'Art', 'Poetry'];
const trendingCreators = users.slice(0, 4);

export default function ExplorePage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
          Explore the Onchain Universe
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
          Discover trending posts, find new creators, and see what the community is minting.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8 max-w-2xl mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search by username, tags, or keywords..." className="pl-10 h-12" />
      </div>

      {/* Trending Creators */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4 font-headline">Trending Creators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {trendingCreators.map((creator) => (
            <Link key={creator.id} href={`/vault/${creator.username}`}>
              <Card className="hover:bg-muted transition-colors">
                <CardContent className="p-4 flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={creator.avatarUrl} alt={creator.username} />
                    <AvatarFallback>{creator.username.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{creator.username}</p>
                    <p className="text-sm text-muted-foreground">View Vault</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Posts */}
      <Tabs defaultValue="most-collected">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
            <h2 className="text-2xl font-bold font-headline">Discover Posts</h2>
            <TabsList>
                <TabsTrigger value="most-collected"><Flame className="w-4 h-4 mr-2"/>Most Collected</TabsTrigger>
                <TabsTrigger value="most-recent"><Clock className="w-4 h-4 mr-2"/>Most Recent</TabsTrigger>
            </TabsList>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
            {categories.map(category => (
                <Button key={category} variant={category === 'All' ? 'default' : 'outline'}>
                    {category}
                </Button>
            ))}
        </div>

        <TabsContent value="most-collected">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {nftPosts.map((nft) => (
              <NftCard key={nft.id} nft={nft} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="most-recent">
           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...nftPosts].reverse().map((nft) => (
              <NftCard key={nft.id} nft={nft} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
