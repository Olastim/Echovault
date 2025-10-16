# **App Name**: EchoVault

## Core Features:

- Social Media Post Fetching: Fetches posts from connected social media accounts (e.g., X/Twitter) using their APIs, allowing users to select posts for minting.
- NFT Minting: Mints selected social media posts as NFTs (ERC-721 or ERC-1155) on the Base or Polygon network. The system handles metadata upload to IPFS and smart contract interaction.
- Vault Display: Displays a user's minted posts as NFT cards within their personal vault. Each card includes a timestamp, blockchain verification badge, and a link to view the NFT on BaseScan.
- Smart Account Generation: Generates a new 'smart account' for each new user.
- Explore Trending Posts: The explore tab displays trending onchain posts with filtering based on the popularity and time posted.
- Tag Generation: Uses an AI tool to generate relevant tags for posts to improve searchability on the explore page.

## Style Guidelines:

- Primary color: A vibrant indigo (#4F46E5) to reflect a social and futuristic aesthetic.
- Background color: A very light gray (#F9FAFB), providing a clean and modern base.
- Accent color: A cyan (#06B6D4) for highlights and interactive elements, adding to the futuristic feel.
- Body and headline font: 'Inter' (sans-serif) for a modern and clean aesthetic. Note: currently only Google Fonts are supported.
- Use clean, minimalist icons for features and navigation.
- Implement a card-based layout with rounded corners and subtle shadows.
- Employ smooth transitions and hover effects using Framer Motion to enhance the user experience.