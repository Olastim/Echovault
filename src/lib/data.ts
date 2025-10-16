import type { User, SocialPost, NftPost, Reward, LeaderboardUser } from '@/lib/types';

export const users: User[] = [
  {
    id: '1',
    username: 'cryptodev',
    avatarUrl: 'https://picsum.photos/seed/101/100/100',
    walletAddress: '0x1234...5678',
    bio: 'Building the future of the decentralized web. Onchain enthusiast.',
    socialLinks: {
      twitter: 'https://twitter.com/cryptodev',
      github: 'https://github.com/cryptodev',
    },
  },
  {
    id: '2',
    username: 'artchain',
    avatarUrl: 'https://picsum.photos/seed/102/100/100',
    walletAddress: '0xABCD...EFGH',
    bio: 'Digital artist exploring the intersection of art and blockchain.',
    socialLinks: {
      twitter: 'https://twitter.com/artchain',
      instagram: 'https://instagram.com/artchain',
    },
  },
  {
    id: '3',
    username: 'poetverse',
    avatarUrl: 'https://picsum.photos/seed/103/100/100',
    walletAddress: '0x9876...5432',
    bio: 'Weaving words into immutable tapestries on the blockchain.',
    socialLinks: {
      twitter: 'https://twitter.com/poetverse',
    },
  },
];

export const socialPosts: SocialPost[] = [
  {
    id: 'post1',
    platform: 'twitter',
    author: users[0],
    content: "Just shipped a new feature for EchoVault! Users can now see real-time minting progress. It's all about transparency and building trust in the ecosystem. #web3 #dev #blockchain",
    imageUrl: 'https://picsum.photos/seed/201/800/600',
    timestamp: new Date('2024-07-20T10:00:00Z').toISOString(),
    stats: {
      likes: 120,
      retweets: 45,
    },
  },
  {
    id: 'post2',
    platform: 'twitter',
    author: users[0],
    content: 'Exploring the potential of ERC-1155 for batch minting posts. Could be a game-changer for creators looking to archive their entire blog onchain. #NFTs #Solidity',
    timestamp: new Date('2024-07-19T15:30:00Z').toISOString(),
    stats: {
      likes: 88,
      retweets: 22,
    },
  },
];

export const nftPosts: NftPost[] = [
  {
    id: 'nft1',
    owner: users[0],
    originalPost: socialPosts[0],
    tokenId: '101',
    contractAddress: '0xMOCK...C0NTRACT',
    mintTimestamp: new Date('2024-07-20T10:05:00Z').toISOString(),
    transactionHash: '0xabc...def',
    ipfsUrl: 'ipfs://bafybeigdyrzt5s6dfx...',
    tags: ['web3', 'dev', 'blockchain', 'transparency'],
  },
  {
    id: 'nft2',
    owner: users[1],
    tokenId: '102',
    contractAddress: '0xMOCK...C0NTRACT',
    mintTimestamp: new Date('2024-07-18T12:00:00Z').toISOString(),
    transactionHash: '0x123...456',
    ipfsUrl: 'ipfs://bafybeigdyrzt5s6dfy...',
    tags: ['art', 'generative', 'abstract'],
    originalPost: {
      id: 'post3',
      platform: 'instagram',
      author: users[1],
      content: 'Lost in the digital ether. My latest generative piece, "Binary Sunset," is an exploration of color and algorithm. Each viewing reveals a new perspective.',
      imageUrl: 'https://picsum.photos/seed/202/800/600',
      timestamp: new Date('2024-07-18T11:55:00Z').toISOString(),
      stats: {
        likes: 543,
        comments: 78,
      },
    },
  },
  {
    id: 'nft3',
    owner: users[2],
    tokenId: '103',
    contractAddress: '0xMOCK...C0NTRACT',
    mintTimestamp: new Date('2024-07-17T09:30:00Z').toISOString(),
    transactionHash: '0x789...abc',
    ipfsUrl: 'ipfs://bafybeigdyrzt5s6dfz...',
    tags: ['poetry', 'nature', 'haiku'],
    originalPost: {
      id: 'post4',
      platform: 'twitter',
      author: users[2],
      content: 'Silent stream reflects,\nImmutable moon on water,\nCode and verse connect.',
      imageUrl: 'https://picsum.photos/seed/203/800/600',
      timestamp: new Date('2024-07-17T09:25:00Z').toISOString(),
      stats: {
        likes: 210,
        retweets: 99,
      },
    },
  },
  {
    id: 'nft4',
    owner: users[0],
    tokenId: '104',
    contractAddress: '0xMOCK...C0NTRACT',
    mintTimestamp: new Date('2024-07-16T18:00:00Z').toISOString(),
    transactionHash: '0xdef...123',
    ipfsUrl: 'ipfs://bafybeigdyrzt5s6dfa...',
    tags: ['motivation', 'success', 'grind'],
    originalPost: {
      id: 'post5',
      platform: 'linkedin',
      author: users[0],
      content: 'The journey of a thousand lines of code begins with a single commit. Stay focused, stay consistent. #developer #motivation',
      imageUrl: 'https://picsum.photos/seed/204/800/600',
      timestamp: new Date('2024-07-16T17:50:00Z').toISOString(),
      stats: {
        likes: 350,
        comments: 40,
      },
    },
  },
];

export const rewards: Reward[] = [
    {
      id: 'reward1',
      title: 'First Mint',
      description: 'You minted your first post on EchoVault!',
      icon: 'Feather',
      unlocked: true,
    },
    {
      id: 'reward2',
      title: 'Vault Starter',
      description: 'Mint 5 posts to build your onchain legacy.',
      icon: 'Box',
      unlocked: true,
    },
    {
      id: 'reward3',
      title: 'Verified Creator',
      description: 'Connect your social accounts and get verified.',
      icon: 'CheckCircle',
      unlocked: false,
    },
    {
      id: 'reward4',
      title: 'Collector',
      description: 'Collect an NFT from another creator.',
      icon: 'Heart',
      unlocked: false,
    }
]

export const leaderboard: LeaderboardUser[] = [
    { rank: 1, user: users[0], points: 1500, mints: 45 },
    { rank: 2, user: users[1], points: 1250, mints: 30 },
    { rank: 3, user: users[2], points: 980, mints: 22 },
    { rank: 4, user: { ...users[0], id: '4', username: 'chainwriter', avatarUrl: 'https://picsum.photos/seed/104/100/100', walletAddress: '0x...' }, points: 850, mints: 18 },
]
