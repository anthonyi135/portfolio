import { motion } from 'framer-motion';
import { Radio, ShieldCheck, Film } from 'lucide-react';

const AboutMe = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-6 bg-[#111113] text-white border-t border-zinc-800"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Grid: Photo + Founder Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          {/* Left: Real Working Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="bg-black border border-zinc-800 rounded-lg overflow-hidden">
              <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-950">
                <img
                  src="/tony-on-set.jpg"
                  alt="Anthony Ibuzo on set — Founder of Tonyshotit Studios"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between bg-black text-white border-t border-zinc-800">
                <div>
                  <p className="text-sm font-bold tracking-wide">Anthony Ibuzo</p>
                  <p className="text-[11px] font-mono text-sky-400 uppercase tracking-wider mt-0.5">
                    Founder &amp; Technical Director
                  </p>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 border border-zinc-800 px-2.5 py-1 rounded">
                  LAGOS, NG
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative & Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-sky-400 mb-4">
              01 // ABOUT THE DIRECTOR
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-white mb-8">
              Seeing Light <span className="text-sky-400">Differently.</span>
            </h2>

            <div className="space-y-5 text-zinc-300 text-base sm:text-[17px] leading-relaxed mb-10">
              <p>
                I’ve spent the last <strong className="text-white font-bold">five years</strong> in the video production space, moving from solo camera work into directing multi-camera live broadcasts, signal routing, and commercial cinematography across Lagos.
              </p>

              <p>
                Living with <strong className="text-white font-bold">albinism</strong> has fundamentally shaped how I approach every frame. When your eyes are naturally more sensitive to light, you never take exposure, contrast, or visual clarity for granted. It forced me to become far more intentional—relying on calibrated monitoring, technical precision, and controlled lighting rather than guesswork.
              </p>

              <p className="text-zinc-400">
                What people often assume is a limitation became the exact edge that made me a sharper cinematographer and a calmer director in the control room. Whether I’m switching a high-stakes live broadcast or directing a commercial shoot, the standard stays the same: clean engineering, zero fluff, and visuals that hold up under pressure.
              </p>
            </div>

            {/* Crisp Solid Metrics Strip */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-800">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">5+ Years</p>
                <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1">
                  In Video &amp; Live
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-sky-400">Multi-Cam</p>
                <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1">
                  Broadcast Directing
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">End-to-End</p>
                <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1">
                  Crew &amp; Signal
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Two-Column Studio Capabilities */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          <div className="bg-black p-7 sm:p-9 rounded-lg border border-zinc-800">
            <h3 className="text-lg sm:text-xl font-black text-white mb-3 flex items-center gap-2.5">
              <Radio className="w-5 h-5 text-sky-400" /> Live Vision Mixing &amp; Directing
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              We engineer zero-failure live broadcasts for university ceremonies, corporate symposiums, and large-scale live events. Managing multi-camera vision mixers, NDI/SDI signal distribution, ISO recordings, and multi-platform RTMP streams, we keep transmissions rock-solid from call time to sign-off.
            </p>
          </div>

          <div className="bg-black p-7 sm:p-9 rounded-lg border border-zinc-800">
            <h3 className="text-lg sm:text-xl font-black text-white mb-3 flex items-center gap-2.5">
              <Film className="w-5 h-5 text-sky-400" /> Commercial Digital Cinema
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              From aerial perspectives to stabilized roving camera work and clean post-production finishing, we deliver brand documentaries, promotional visuals, and archival coverage for organizations that care about craft.
            </p>
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 border-t border-zinc-800 pt-8">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> CAC Registered Entity (BN: 9926513)
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-sky-500" /> Corporate Compliance &amp; TIN Ready
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-zinc-500" /> Based in Lagos, Nigeria
          </span>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;