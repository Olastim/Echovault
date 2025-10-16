export type User = {
  id: string;
  username: string;
  avatarUrl: string;
  walletAddress: string;
  bio: string;
  socialLinks: {
    twitter?: string;
    github?: string;
    instagram?: string;
  };
};

export type SocialPost = {
  id: string;
  platform: 'twitter' | 'instagram' | 'linkedin' | 'other';
  author: User;
  content: string;
  imageUrl?: string;
  timestamp: string;
  stats: {
    likes: number;
    retweets?: number;
    comments?: number;
  };
};

export type NftPost = {
  id: string;
  owner: User;
  tokenId: string;
  contractAddress: string;
  mintTimestamp: string;
  transactionHash: string;
  ipfsUrl: string;
  tags: string[];
  originalPost: SocialPost;
};

export type Reward = {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlocked: boolean;
}

export type LeaderboardUser = {
    rank: number;
    user: User;
    points: number;
    mints: number;
}
