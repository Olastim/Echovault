import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Check } from 'lucide-react';

const teamMembers = [
  {
    name: 'Alex "Archon" Doe',
    role: 'Founder & Lead Developer',
    avatarId: 'team-member-1',
  },
  {
    name: 'Jane "Cipher" Smith',
    role: 'Smart Contract & Protocol Engineer',
    avatarId: 'team-member-2',
  },
  {
    name: 'Sam "Vertex" Chen',
    role: 'UX/UI & Community Lead',
    avatarId: 'team-member-3',
  },
];

const values = [
    { name: 'Authenticity', description: 'Upholding the truth and origin of digital content.' },
    { name: 'Permanence', description: 'Ensuring that what is valuable endures beyond platforms.' },
    { name: 'Simplicity', description: 'Making the power of blockchain accessible to everyone.' },
    { name: 'Ownership', description: 'Returning control of digital identity and assets to the creator.' },
]

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-primary tracking-wide uppercase">Our Story</h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl font-headline">
            From Ephemeral to Eternal
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            We saw a digital world where voices could be silenced, history rewritten, and authorship questioned. We decided to build a solution.
          </p>
        </div>

        <div className="mt-20">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="relative h-80">
              <Image
                className="rounded-lg shadow-lg object-cover"
                src="https://picsum.photos/seed/401/800/600"
                alt="Digital library"
                fill
                data-ai-hint="library future"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">The Problem of Lost Content</h3>
              <p className="mt-4 text-lg text-muted-foreground">
                In today's fast-paced digital landscape, social media posts, valuable articles, and even personal memories are fragile. Platforms shut down, accounts get suspended, and content is silently deleted. The digital ink we use is often erasable, leaving our history vulnerable.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                EchoVault was born from this frustration. We believe your digital voice is a part of your legacy. It should be permanent, verifiable, and truly yours.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">Our Core Mission & Values</h3>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                We are driven by a set of principles that guide every feature we build.
              </p>
          </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {values.map((value) => (
                    <Card key={value.name}>
                        <CardContent className="p-6">
                            <h4 className="text-lg font-semibold">{value.name}</h4>
                            <p className="mt-2 text-muted-foreground">{value.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

        <div className="mt-20 bg-secondary rounded-lg p-8 md:p-12">
            <div className="text-center">
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">Meet the Contributors</h3>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    A passionate group of builders, designers, and visionaries dedicated to a decentralized future.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                {teamMembers.map((member) => {
                const avatar = PlaceHolderImages.find((img) => img.id === member.avatarId);
                return (
                    <div key={member.name} className="text-center">
                    {avatar && (
                        <Image
                        className="mx-auto h-24 w-24 rounded-full"
                        src={avatar.imageUrl}
                        alt=""
                        width={96}
                        height={96}
                        data-ai-hint={avatar.imageHint}
                        />
                    )}
                    <div className="mt-4">
                        <h4 className="text-lg font-medium">{member.name}</h4>
                        <p className="text-primary">{member.role}</p>
                    </div>
                    </div>
                );
                })}
            </div>
        </div>
      </div>
    </div>
  );
}
