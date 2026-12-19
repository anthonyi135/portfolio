import { motion } from 'framer-motion';
import { Radio, ShieldCheck, Award, Film, Aperture } from 'lucide-react';

const AboutMe = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-4 bg-black relative overflow-hidden border-t border-zinc-900"
    >
      {/* Subtle Ambient Blue Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[320px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #0284c7 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-semibold tracking-widest text-sky-400 uppercase mb-5">
            <Award className="w-3.5 h-3.5" /> Founder &amp; Technical Director
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-5">
            Seeing Light <span className="text-sky-400">Differently.</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Five years in the video space—built on technical discipline, deliberate lighting, and zero-failure broadcast engineering.
          </p>
        </motion.div>

        {/* Main Founder Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-7 sm:p-10 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-blue-600 to-transparent" />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Narrative */}
            <div className="lg:col-span-8 space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-widest mb-2">
                <Aperture className="w-4 h-4" /> Anthony Ibuzo — Behind Tonyshotit Studios
              </div>

              <p>
                I’ve spent the last <span className="text-white font-semibold">five years</span> in the video production space, evolving from solo camera work into directing multi-camera live broadcasts, signal routing, and commercial cinematography across Lagos.
              </p>

              <p>
                Living with <span className="text-white font-semibold">albinism</span> has fundamentally shaped how I approach every frame. When your eyes are naturally more sensitive to light, you never take exposure, contrast, or visual clarity for granted. It forced me to become far more intentional—relying on calibrated monitoring, technical precision, and controlled lighting rather than guesswork.
              </p>

              <p className="text-zinc-400">
                What people often assume is a limitation became the exact edge that made me a sharper cinematographer and a calmer director in the control room. Whether I’m switching a high-stakes live broadcast or grading a commercial film, the standard never changes: clean engineering, authentic storytelling, and visuals that hold up under pressure.
              </p>
            </div>

            {/* Right Column: Quick Metrics Stack */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4 bg-black/60 border border-zinc-900 rounded-xl p-5">
              <div className="border-b border-zinc-900 pb-4">
                <p className="text-3xl font-black text-white">5+ Years</p>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                  Video &amp; Broadcast Experience
                </p>
              </div>
              <div className="border-b border-zinc-900 pb-4">
                <p className="text-3xl font-black text-sky-400">Multi-Cam</p>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                  Live Switching &amp; Signal Routing
                </p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">DaVinci</p>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                  Calibrated Color &amp; Post-Production
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two-Column Studio Capabilities */}
        <div className="grid md:grid-cols-2 gap-6 text-zinc-400 text-sm sm:text-base leading-relaxed mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-900 hover:border-zinc-800 transition-colors"
          >
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Radio className="w-5 h-5 text-sky-400" /> Live Vision Mixing &amp; Directing
            </h3>
            <p>
              We engineer zero-failure live broadcasts for university ceremonies, corporate symposiums, and large-scale live events. Managing multi-camera vision mixers, NDI/SDI signal distribution, ISO recordings, and multi-platform RTMP streams, we keep live transmissions rock-solid from call time to sign-off.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-zinc-950 p-6 sm:p-8 rounded-2xl border border-zinc-900 hover:border-zinc-800 transition-colors"
          >
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <Film className="w-5 h-5 text-amber-400" /> Commercial Digital Cinema
            </h3>
            <p>
              Every film project is finished in DaVinci Resolve Studio with calibrated color science. From aerial perspectives to stabilized roving camera work, we deliver high-impact brand documentaries, promotional visuals, and archival coverage for organizations that care about craft.
            </p>
          </motion.div>
        </div>

        {/* Trust Badges Bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-semibold uppercase tracking-wider text-zinc-400 border-t border-zinc-900 pt-10">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> CAC Registered Entity (BN: 9926513)
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-400" /> Corporate Compliance &amp; TIN Ready
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" /> Based in Lagos, Nigeria
          </span>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;