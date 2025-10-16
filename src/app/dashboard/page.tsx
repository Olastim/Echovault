'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PostCard } from '@/components/dashboard/post-card';
import { NftCard } from '@/components/shared/nft-card';
import { users, socialPosts, nftPosts } from '@/lib/data';
import type { SocialPost } from '@/lib/types';
import { MintModal } from '@/components/dashboard/mint-modal';
import { Twitter, Github, Globe } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [isMintModalOpen, setIsMintModalOpen] = useState(false);

  const user = users[0]; // Mock logged-in user

  const handleMintClick = (post: SocialPost) => {
    setSelectedPost(post);
    setIsMintModalOpen(true);
  };
  
  const userNfts = nftPosts.filter(nft => nft.owner.id === user.id);

  return (
    <>
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* User Profile Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Avatar className="h-24 w-24 border-4 border-primary/50">
              <AvatarImage src={user.avatarUrl} alt={user.username} />
              <AvatarFallback>{user.username.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold font-headline">{user.username}</h1>
              <p className="text-muted-foreground font-mono text-sm mt-1">{user.walletAddress}</p>
              <p className="mt-2 max-w-lg text-muted-foreground">{user.bio}</p>
              <div className="mt-3 flex justify-center sm:justify-start items-center space-x-4">
                {user.socialLinks.twitter && (
                    <Link href={user.socialLinks.twitter} target="_blank" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5"/></Link>
                )}
                {user.socialLinks.github && (
                    <Link href={user.socialLinks.github} target="_blank" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5"/></Link>
                )}
                <Link href={`/vault/${user.username}`} target="_blank" className="text-muted-foreground hover:text-primary"><Globe className="h-5 w-5"/></Link>
              </div>
            </div>
            <div className="sm:ml-auto">
              <Button variant="outline">Edit Profile</Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="my-posts">
          <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
            <TabsTrigger value="my-posts">My Posts</TabsTrigger>
            <TabsTrigger value="my-vault">My Vault ({userNfts.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="my-posts" className="mt-6">
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
              {socialPosts.map((post) => (
                <PostCard key={post.id} post={post} onMint={handleMintClick} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="my-vault" className="mt-6">
            {userNfts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {userNfts.map((nft) => (
                    <NftCard key={nft.id} nft={nft} />
                ))}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">Your Vault is Empty</h3>
                    <p className="text-muted-foreground mt-2">Mint a post to start your onchain collection.</p>
                </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <MintModal
        post={selectedPost}
        isOpen={isMintModalOpen}
        onOpenChange={setIsMintModalOpen}
      />
    </>
  );
}
