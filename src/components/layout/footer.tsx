import Link from 'next/link';
import { Layers, Twitter, GitMerge } from 'lucide-react';

const socialLinks = [
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Discord', href: '#', icon: GitMerge },
];

const footerLinks = [
  { name: 'Docs', href: '#' },
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center space-x-6 md:order-2">
            {socialLinks.map((item) => (
              <Link key={item.name} href={item.href} className="text-muted-foreground hover:text-primary">
                <span className="sr-only">{item.name}</span>
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <Link href="/" className="flex justify-center items-center space-x-2">
                <Layers className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">EchoVault</span>
            </Link>
          </div>
        </div>
        <nav className="-mx-5 -my-2 flex flex-wrap justify-center mt-8" aria-label="Footer">
          {footerLinks.map((item) => (
            <div key={item.name} className="px-5 py-2">
              <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary">
                {item.name}
              </Link>
            </div>
          ))}
        </nav>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} EchoVault. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
