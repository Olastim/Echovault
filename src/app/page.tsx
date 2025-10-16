'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Lock, Award, Infinity, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <span className="text-2xl">1</span>,
    title: 'Connect Your Socials',
    description: 'Link your X/Twitter, Instagram, or other social accounts in seconds. No private keys needed.',
  },
  {
    icon: <span className="text-2xl">2</span>,
    title: 'Select a Post',
    description: 'Choose any post from your connected accounts to mint. We fetch your content automatically.',
  },
  {
    icon: <span className="text-2xl">3</span>,
    title: 'Mint as an NFT',
    description: 'With one click, your post is stored on IPFS and minted as an NFT on the blockchain, forever.',
  },
];

const benefits = [
  {
    icon: Lock,
    title: 'Proof of Authorship',
    description: 'Cryptographically prove you are the original author of your content, combating misinformation and theft.',
  },
  {
    icon: Infinity,
    title: 'Permanent Preservation',
    description: 'Your minted posts are stored on decentralized networks, safe from deletion, censorship, or platform shutdowns.',
  },
  {
    icon: Award,
    title: 'True Ownership',
    description: 'Own your digital voice as a tangible asset in your crypto wallet, tradable and programmable.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
            <div
                aria-hidden="true"
                className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-20"
            >
                <div className="h-56 bg-gradient-to-br from-primary to-cyan-400 blur-[106px] "></div>
                <div className="h-32 bg-gradient-to-r from-cyan-400 to-indigo-600 blur-[106px] "></div>
            </div>
          <div className="container px-4 md:px-6 relative">
            <div className="grid grid-cols-1 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                  Preserve Your Digital Voice{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    Onchain
                  </span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                  Your words deserve forever. EchoVault allows you to mint your social media posts as permanent NFTs, proving authenticity and securing your legacy on the blockchain.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link href="/signup">
                        <Button size="lg" className="w-full sm:w-auto">
                        Mint Your First Post <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                  </motion.div>
                   <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link href="/features">
                        <Button size="lg" variant="outline" className="w-full sm:w-auto">
                            Learn More
                        </Button>
                    </Link>
                   </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 sm:py-24 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Simple as One, Two, Three</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Start building your onchain legacy in just a few clicks.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary font-bold">
                        {step.icon}
                      </div>
                      <CardTitle className="pt-4">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why EchoVault Section */}
        <section className="py-16 sm:py-24">
          <div className="container px-4 md:px-6">
            <div className="lg:text-center">
              <h2 className="font-semibold text-primary">Why EchoVault?</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl font-headline">
                Own Your Voice, Truly
              </p>
              <p className="mt-4 max-w-2xl text-xl text-muted-foreground lg:mx-auto">
                In a world of digital impermanence and misinformation, EchoVault provides the tools for authenticity and permanence.
              </p>
            </div>
            <div className="mt-10">
              <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                {benefits.map((benefit) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                  >
                    <dt>
                      <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                        <benefit.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <p className="ml-16 text-lg leading-6 font-medium">{benefit.title}</p>
                    </dt>
                    <dd className="mt-2 ml-16 text-base text-muted-foreground">{benefit.description}</dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
