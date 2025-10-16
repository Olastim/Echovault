'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Loader2, Gem, X, CheckCircle, ArrowUpRight } from 'lucide-react';
import { generateRelevantTags } from '@/ai/flows/generate-relevant-tags';
import type { SocialPost } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '../ui/card';
import Image from 'next/image';
import Link from 'next/link';

type MintModalProps = {
  post: SocialPost | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

type MintingState = 'idle' | 'loading_tags' | 'tagging' | 'minting' | 'success';

export function MintModal({ post, isOpen, onOpenChange }: MintModalProps) {
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [mintingState, setMintingState] = useState<MintingState>('idle');
  const { toast } = useToast();

  useEffect(() => {
    async function getTags() {
      if (post && isOpen) {
        setMintingState('loading_tags');
        try {
          const result = await generateRelevantTags({ postContent: post.content });
          setTags(result.tags);
          setMintingState('tagging');
        } catch (error) {
          console.error('Failed to generate tags:', error);
          toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not generate AI tags for this post.',
          });
          setMintingState('tagging'); // Allow manual tagging
        }
      }
    }
    if (isOpen) {
        getTags();
    }
  }, [post, isOpen, toast]);
  
  const handleTagInputKeydown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };
  
  const handleMint = async () => {
    setMintingState('minting');
    // Simulate IPFS upload and blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setMintingState('success');
    toast({
      title: 'Mint Successful!',
      description: 'Your post is now preserved forever onchain.',
      action: (
        <Button asChild variant="secondary" size="sm">
          <Link href="#" target="_blank">View on BaseScan</Link>
        </Button>
      ),
    });
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setMintingState('idle');
      setTags([]);
      setTagInput('');
    }, 300); // delay to allow for closing animation
  };

  const renderContent = () => {
    if (!post) return null;

    if (mintingState === 'success') {
      return (
        <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4"/>
            <h3 className="text-2xl font-bold mb-2">Minted Successfully!</h3>
            <p className="text-muted-foreground mb-6">Your digital voice is now part of the permanent record.</p>
            <Card className="text-left">
                <CardContent className="p-4">
                    <p className="font-semibold line-clamp-1">{post.content}</p>
                    <p className="text-sm text-muted-foreground mt-2">Transaction Hash:</p>
                    <p className="text-sm font-mono break-all">0x123...abc</p>
                </CardContent>
            </Card>
            <div className="flex gap-4 mt-6">
                 <Button asChild variant="secondary" className="w-full">
                    <Link href="#" target="_blank" rel="noopener noreferrer">
                        View on BaseScan <ArrowUpRight className="ml-2 h-4 w-4"/>
                    </Link>
                </Button>
                <Button onClick={handleClose} className="w-full">Close</Button>
            </div>
        </div>
      );
    }
    
    return (
        <>
         <DialogHeader>
          <DialogTitle>Mint Your Post as an NFT</DialogTitle>
          <DialogDescription>Preserve this moment onchain. Review the details and add relevant tags.</DialogDescription>
        </DialogHeader>
        
        <Card className="my-4">
            <CardContent className="p-4">
                {post.imageUrl && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-md mb-4">
                        <Image src={post.imageUrl} alt="Post content" layout="fill" className="object-cover" data-ai-hint="post image" />
                    </div>
                )}
                <p className="text-sm max-h-24 overflow-y-auto">{post.content}</p>
            </CardContent>
        </Card>

        <div>
          <label className="text-sm font-medium">Tags</label>
          <p className="text-xs text-muted-foreground mb-2">Add tags to improve discoverability. Press Enter to add a tag.</p>
          <div className="flex flex-wrap gap-2 p-2 border rounded-md min-h-[40px]">
            {tags.map(tag => (
              <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                {tag}
                <button onClick={() => removeTag(tag)} className="rounded-full hover:bg-muted-foreground/20">
                  <X className="h-3 w-3"/>
                </button>
              </Badge>
            ))}
            {mintingState === 'loading_tags' && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin"/>
                    <span>Generating AI tags...</span>
                </div>
            )}
             {mintingState !== 'loading_tags' && (
                <Input 
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={handleTagInputKeydown}
                    placeholder="Add a tag..."
                    className="flex-1 border-none shadow-none focus-visible:ring-0 h-auto p-0 m-0"
                />
             )}
          </div>
        </div>
        
        <DialogFooter className="mt-4">
            <Button variant="outline" onClick={handleClose}>Cancel</Button>
            <Button onClick={handleMint} disabled={mintingState === 'minting' || mintingState === 'loading_tags'}>
              {mintingState === 'minting' ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Minting...
                </>
              ) : (
                <>
                  <Gem className="mr-2 h-4 w-4" />
                  Mint Now
                </>
              )}
            </Button>
        </DialogFooter>
        </>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
