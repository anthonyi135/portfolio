import { motion } from 'framer-motion';
import { Film, Radio, Layers, Check, ArrowRight } from 'lucide-react';

interface ProductionTiersProps {
  onSelectTier: (serviceType: string) => void;
}

const tiers = [
  {
    badge: 'TIER 01 // COMMERCIAL & BRAND',
    title: 'Cinema & Content Production',
    serviceKey: 'Commercial Video & Editing',
    description:
      'Visual storytelling for corporate documentaries, brand campaigns, executive interviews, and vertical social reels.',
    cardStyle: 'bg-black border-zinc-800 hover:border-zinc-600',
    badgeColor: 'text-zinc-400',
    checkColor: 'text-sky-400',
    icon: Film,
    buttonStyle: 'bg-zinc-900 hover:bg-white text-white hover:text-black border border-zinc-700',
    features: [
      '4K Cinema Camera Package (Sony FX30 / A7III)',
      'DJI RS 5 Gimbal & 4K Aerial Drone Coverage',
      'Wireless Lavalier Audio & Studio Lighting',
      'DaVinci Resolve Studio Color Grade & Master Cuts',
      '9:16 Vertical Reels + 16:9 Master Deliverables',
    ],
  },
  {
    badge: 'TIER 02 // MOST REQUESTED',
    title: 'Multi-Camera Live Broadcast',
    serviceKey: 'Live Multi-Camera Broadcast',
    featured: true,
    description:
      'Turnkey live video switching, multi-destination streaming, and clean audio routing for conferences, concerts, and ceremonies.',
    cardStyle: 'bg-black border-sky-500 border-t-4',
    badgeColor: 'text-sky-400',
    checkColor: 'text-sky-400',
    icon: Radio,
    buttonStyle: 'bg-sky-500 hover:bg-sky-400 text-black font-black',
    features: [
      '3 to 6+ Synchronous Camera Feeds (Wired & Wireless)',
      'Blackmagic ATEM / GoStream ISO Vision Mixing',
      'Custom Lower-Thirds, Lyrics & NDI Graphic Overlays',
      'Simultaneous YouTube, Instagram & Zoom RTMP Feeds',
      'Dedicated Client Portal Delivery of Master Program',
    ],
  },
  {
    badge: 'TIER 03 // FULL HYBRID',
    title: 'Full Broadcast + Post-Production',
    serviceKey: 'Hybrid Broadcast + Post-Production',
    description:
      'End-to-end event engineering combining live multi-cam transmission with dedicated roving cinema units for post-event films.',
    cardStyle: 'bg-black border-zinc-800 hover:border-zinc-600',
    badgeColor: 'text-zinc-400',
    checkColor: 'text-sky-400',
    icon: Layers,
    buttonStyle: 'bg-zinc-900 hover:bg-white text-white hover:text-black border border-zinc-700',
    features: [
      'Full Live Broadcast Crew + Roving Cinema Unit',
      'Multi-Track ISO Recording for Post-Event Re-Cuts',
      'Aerial Drone Establishing & Crowd Sequences',
      'Same-Day Social Highlight Reel Turnaround',
      'Comprehensive Technical Rider & Signal Routing',
    ],
  },
];

const ProductionTiers = ({ onSelectTier }: ProductionTiersProps) => {
  return (
    <section className="py-24 sm:py-32 px-6 bg-[#0A0A0A] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-2xl"
        >
          <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-sky-400 mb-4">
            02 // PRODUCTION SCOPES
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Production Packages
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Pick a tier below to configure a custom rate card and crew sheet for your shoot or live event.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-lg border p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${tier.cardStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${tier.badgeColor}`}>
                      {tier.badge}
                    </span>
                    <div className="w-9 h-9 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${tier.featured ? 'text-sky-400' : 'text-zinc-300'}`} />
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight mb-3">
                    {tier.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  <ul className="space-y-3 mb-8 border-t border-zinc-900 pt-6">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tier.checkColor}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(tier.serviceKey)}
                  className={`w-full py-3.5 px-5 rounded text-xs font-bold uppercase tracking-widest transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer ${tier.buttonStyle}`}
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductionTiers;