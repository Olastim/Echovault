'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import type { NftPost } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';

type NftCardProps = {
  nft: NftPost;
};

export function NftCard({ nft }: NftCardProps) {
  return (
    <motion.div
      whileHover="hover"
      className="w-full"
      style={{ perspective: 800 }}
    >
      <motion.div
        variants={{
          initial: { y: 20, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          hover: { y: -5, scale: 1.02, rotateX: 5, boxShadow: "0px 10px 30px -5px rgba(0, 0, 0, 0.1)" },
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="h-full"
      >
        <Card className="overflow-hidden h-full flex flex-col">
          {nft.originalPost.imageUrl && (
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={nft.originalPost.imageUrl}
                alt={nft.originalPost.content.substring(0, 50)}
                fill
                className="object-cover"
                data-ai-hint="post image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <BadgeCheck className="absolute top-2 right-2 h-6 w-6 text-cyan-400 fill-background" />
            </div>
          )}
          <CardHeader>
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={nft.owner.avatarUrl} alt={nft.owner.username} />
                <AvatarFallback>{nft.owner.username.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{nft.owner.username}</p>
                <p className="text-xs text-muted-foreground">Minted {formatDistanceToNow(new Date(nft.mintTimestamp), { addSuffix: true })}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm line-clamp-3">{nft.originalPost.content}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {nft.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary">#{tag}</Badge>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild variant="secondary" className="w-full">
              <Link href={`https://basescan.org/tx/${nft.transactionHash}`} target="_blank" rel="noopener noreferrer">
                View on BaseScan
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
}
