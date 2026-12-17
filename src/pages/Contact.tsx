import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Globe, Instagram, Linkedin, Mail, MapPin, MessageCircle, Snowflake, UserPlus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import TechGridBackground from '@/components/ui/TechGridBackground';
import ScrambleText from '@/components/fx/ScrambleText';

type Channel = { icon: LucideIcon; platform: string; handle: string; note: string; href: string };

const CHANNELS: Channel[] = [
  {
    icon: Instagram,
    platform: 'Instagram',
    handle: '@sscs.vitc',
    note: 'Official Instagram of IEEE SSCS VIT Chennai',
    href: 'https://www.instagram.com/sscs.vitc/',
  },
  {
    icon: Instagram,
    platform: 'Instagram',
    handle: '@ieee_sscs_vitcc',
    note: 'Events, recruitment and updates',
    href: 'https://www.instagram.com/ieee_sscs_vitcc/',
  },
  {
    icon: Linkedin,
    platform: 'LinkedIn',
    handle: 'ieee-sscs-vitc',
    note: 'IEEE Solid-State Circuits Society | VIT Chennai Student Chapter',
    href: 'https://www.linkedin.com/company/ieee-sscs-vitc/',
  },
  {
    icon: MessageCircle,
    platform: 'WhatsApp',
    handle: 'Community',
    note: 'Announcements for events and recruitment',
    href: 'https://chat.whatsapp.com/Em8uoQtYNPcFTsg3w0dVdo?s=qt&p=a&ilr=1',
  },
  {
    icon: Mail,
    platform: 'Email',
    handle: 'ieee.sscs.vitchennai@gmail.com',
    note: 'For collaborations, sponsorships and queries',
    href: 'mailto:ieee.sscs.vitchennai@gmail.com',
  },
];

/** Events and IEEE links we promote. */
const PROMOS: Channel[] = [
  {
    icon: Snowflake,
    platform: 'Event · 17–18 Dec 2026',
    handle: 'HackNorth: Polar Edition',
    note: '24-hour hybrid hackathon by IEEE SSCS VIT Chennai and the AI Club, online + Kamaraj Auditorium',
    href: 'https://hacknorth.sscsvitc.in/',
  },
  {
    icon: UserPlus,
    platform: 'IEEE Membership',
    handle: 'Join IEEE',
    note: 'Student membership, then add the Solid-State Circuits Society',
    href: 'https://www.ieee.org/membership/join/index.html',
  },
  {
    icon: Globe,
    platform: 'IEEE SSCS (global)',
    handle: 'sscs.ieee.org',
    note: 'The Solid-State Circuits Society: publications, conferences, chip design resources',
    href: 'https://sscs.ieee.org/',
  },
  {
    icon: Linkedin,
    platform: 'LinkedIn · IEEE SSCS (global)',
    handle: 'ieee-solid-state-circuits-society',
    note: 'The global society page',
    href: 'https://www.linkedin.com/showcase/ieee-solid-state-circuits-society/',
  },
];

/** Short links on this site that forward elsewhere (see Go.tsx). */
const SHORT_LINKS = ['instagram', 'linkedin', 'whatsapp', 'hacknorth', 'join', 'email'];

const Cards = ({ items }: { items: Channel[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2">
    {items.map((c, i) => (
      <motion.li key={c.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
        <a
          href={c.href}
          target={c.href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          className="group flex h-full items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/[0.08] backdrop-blur-xl transition-all"
        >
          <c.icon className="w-6 h-6 mt-0.5 shrink-0 text-primary group-hover:scale-110 transition-transform" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.platform}</span>
            <span className="block mt-1 font-medium text-foreground break-all">{c.handle}</span>
            <span className="block mt-1 text-sm text-muted-foreground">{c.note}</span>
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
        </a>
      </motion.li>
    ))}
  </ul>
);

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-14 mb-5 text-xs text-primary tracking-[0.3em] uppercase font-bold">{children}</h2>
);

const Contact = () => (
  <div className="min-h-screen relative text-foreground bg-[#050505] overflow-hidden">
    <TechGridBackground />
    <div className="container mx-auto px-6 py-12 relative z-10">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-all mb-12 px-6 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl group text-sm">
          <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <div className="text-center mb-14">
          <span className="text-[10px] text-primary tracking-[0.4em] uppercase font-bold px-4 py-1 rounded-full border border-primary/20 bg-primary/5">
            Contact
          </span>
          <h1 className="font-heading mt-5 text-[2rem] leading-tight sm:text-5xl font-bold">
            <ScrambleText text="Get in Touch" />
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            IEEE Solid-State Circuits Society, VIT Chennai Student Chapter. Find us on any of these.
          </p>
        </div>

        <Heading>Socials</Heading>
        <Cards items={CHANNELS} />

        <Heading>Events & IEEE</Heading>
        <Cards items={PROMOS} />

        <Heading>Short links</Heading>
        <div className="flex flex-wrap gap-2">
          {SHORT_LINKS.map(k => (
            <a key={k} href={`/${k}`} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 text-sm font-mono text-foreground/80 transition-colors">
              sscsvitc.in/{k}
            </a>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 text-primary" />
          VIT Chennai, Vandalur–Kelambakkam Road, Chennai, India
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
