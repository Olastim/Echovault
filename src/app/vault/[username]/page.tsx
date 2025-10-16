import { notFound } from 'next/navigation';
import { users, nftPosts } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { NftCard } from '@/components/shared/nft-card';
import { Twitter, Github, Copy } from 'lucide-react';
import Link from 'next/link';

export default function VaultPage({ params }: { params: { username: string } }) {
  const user = users.find((u) => u.username === params.username);
  
  if (!user) {
    notFound();
  }

  const userNfts = nftPosts.filter((nft) => nft.owner.id === user.id);

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* User Profile Header */}
      <div className="mb-12 text-center">
        <Avatar className="h-32 w-32 mx-auto border-4 border-primary/50 mb-4">
          <AvatarImage src={user.avatarUrl} alt={user.username} />
          <AvatarFallback className="text-4xl">{user.username.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <h1 className="text-4xl font-bold font-headline">{user.username}</h1>
        <div className="flex items-center justify-center space-x-2 mt-2">
            <p className="text-muted-foreground font-mono text-sm">{user.walletAddress}</p>
            <Button variant="ghost" size="icon" className="h-6 w-6">
                <Copy className="h-4 w-4"/>
            </Button>
        </div>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">{user.bio}</p>
        <div className="mt-4 flex justify-center items-center space-x-4">
            {user.socialLinks.twitter && (
                <Link href={user.socialLinks.twitter} target="_blank" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5"/></Link>
            )}
            {user.socialLinks.github && (
                <Link href={user.socialLinks.github} target="_blank" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5"/></Link>
            )}
        </div>
        <div className="mt-6">
          <Button>Follow</Button>
        </div>
      </div>
      
      {/* Vault Content */}
      <div>
        <h2 className="text-2xl font-bold mb-6 font-headline text-center sm:text-left">
          {user.username}'s Vault ({userNfts.length} items)
        </h2>
        {userNfts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {userNfts.map((nft) => (
              <NftCard key={nft.id} nft={nft} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border-2 border-dashed rounded-lg">
            <h3 className="text-2xl font-semibold">This Vault is Empty</h3>
            <p className="text-muted-foreground mt-2">
              This creator hasn't minted any posts yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
