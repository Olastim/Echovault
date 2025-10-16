import { FeatureCard } from '@/components/shared/feature-card';
import {
  ShieldCheck,
  LogIn,
  Zap,
  Database,
  User,
  Wind,
  Award,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Proof of Authorship',
    description: 'Each mint is cryptographically signed, creating an undeniable link between you and your content.',
  },
  {
    icon: LogIn,
    title: 'Social Login',
    description: 'Easily sign up and log in with your existing Google or X/Twitter accounts. No complex wallet setup required.',
  },
  {
    icon: Zap,
    title: 'One-Click Minting',
    description: 'A seamless, user-friendly process turns your social media posts into NFTs in a single click.',
  },
  {
    icon: Database,
    title: 'Permanent Storage (IPFS)',
    description: 'Your content metadata is stored on the InterPlanetary File System, ensuring it remains available forever.',
  },
  {
    icon: User,
    title: 'Onchain Profile / Vault',
    description: 'All your minted posts are displayed in a personal, shareable vault, creating your onchain portfolio.',
  },
  {
    icon: Wind,
    title: 'Gasless Transactions',
    description: 'We cover the gas fees for you. Mint your posts without needing to hold cryptocurrency.',
  },
  {
    icon: Award,
    title: 'Creator Rewards & Badges',
    description: 'Earn exclusive badges and rewards for reaching minting milestones and growing your onchain presence.',
  },
   {
    icon: Sparkles,
    title: 'AI-Powered Tagging',
    description: 'Our AI suggests relevant tags for your posts, improving their discoverability across the platform.',
  },
];

export default function FeaturesPage() {
  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base font-semibold text-primary tracking-wide uppercase">Features</h2>
        <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl font-headline">
          Powerful Tools for Digital Creators
        </p>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
          Everything you need to secure your digital legacy and own your voice on the blockchain.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </div>
  );
}
