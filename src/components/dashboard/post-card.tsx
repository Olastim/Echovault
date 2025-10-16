import type { SocialPost } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Heart, MessageCircle, Repeat, Gem } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

type PostCardProps = {
  post: SocialPost;
  onMint: (post: SocialPost) => void;
};

export function PostCard({ post, onMint }: PostCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start space-x-4">
          <Avatar>
            <AvatarImage src={post.author.avatarUrl} />
            <AvatarFallback>{post.author.username.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{post.author.username}</div>
              <div className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">via {post.platform}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{post.content}</p>
        {post.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
            <Image src={post.imageUrl} alt="Post image" fill className="object-cover" data-ai-hint="post image" />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex space-x-4 text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Heart className="h-4 w-4" />
            <span className="text-xs">{post.stats.likes}</span>
          </div>
          {post.stats.retweets !== undefined && (
            <div className="flex items-center space-x-1">
              <Repeat className="h-4 w-4" />
              <span className="text-xs">{post.stats.retweets}</span>
            </div>
          )}
           {post.stats.comments !== undefined && (
            <div className="flex items-center space-x-1">
              <MessageCircle className="h-4 w-4" />
              <span className="text-xs">{post.stats.comments}</span>
            </div>
          )}
        </div>
        <Button onClick={() => onMint(post)}>
          <Gem className="mr-2 h-4 w-4" />
          Mint Post
        </Button>
      </CardFooter>
    </Card>
  );
}
