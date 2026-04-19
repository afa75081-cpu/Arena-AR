/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "motion/react";
import { 
  Download, 
  Trophy, 
  Gamepad2, 
  Shield, 
  Zap, 
  Users, 
  ChevronRight, 
  Smartphone,
  Flame,
  Star,
  ChevronDown,
  ShieldAlert,
  Crosshair,
  Youtube,
  Instagram
} from "lucide-react";

export default function App() {
  // Anti-Cheat & Anti-Inspect Security System
  useEffect(() => {
    // 1. Disable Right Click Context Menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // 2. Disable F12, Ctrl+Shift+I, Ctrl+U, etc.
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
        (e.ctrlKey && e.key === "U")
      ) {
        e.preventDefault();
      }
    };

    // 3. Disable Dragging of Images/Links
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const zynoxRef = useRef<HTMLElement>(null);
  const { scrollYProgress: zynoxScrollProgress } = useScroll({
    target: zynoxRef,
    offset: ["start end", "end start"]
  });
  
  const zynoxBgY = useTransform(zynoxScrollProgress, [0, 1], ["-20%", "20%"]);
  const zynoxContentY = useTransform(zynoxScrollProgress, [0, 1], ["50px", "-50px"]);

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // 👉 ENTER YOUR ACTUAL PLAY STORE / MEDIAFIRE / DIRECT APK LINK HERE
  const apkDownloadLink = "?????"; 
  
  // 👉 ENTER YOUR TELEGRAM GROUP LINK HERE
  const telegramLink = "?????"; 

  const faqs = [
    {
      q: "Which games are available for tournaments?",
      a: "Currently, ZYNOX ESPORTS is exclusively dedicated to Free Fire tournaments, ensuring the most competitive and focused environment for Free Fire players."
    },
    {
      q: "How do I participate in a match?",
      a: "Download the ZYNOX ESPORTS APK, create an account, check the upcoming tournament schedule, and use your wallet balance to join the specific Free Fire custom room."
    },
    {
      q: "How long does it take to withdraw winnings?",
      a: "To ensure maximum safety and to prevent fraud, all withdrawal requests are securely processed and can take up to 24 hours to reflect in your account."
    },
    {
      q: "Is fair play guaranteed?",
      a: "Yes. ZYNOX ESPORTS features strict protection measures and monitoring to prevent cheating, giving all players an equal ground to compete."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring", 
        stiffness: 120, 
        damping: 14,
        mass: 1 
      }
    }
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden select-none relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-yellow-500 origin-left z-[60] shadow-[0_0_10px_rgba(250,204,21,0.8)]"
        style={{ scaleX }}
      />
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20 max-w-full">
            <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center group shrink-0 cursor-default">
                {/* Outer Energy Pulse - Removed Blur */}
                <div className="absolute inset-[-4px] bg-yellow-500/20 rounded-xl group-hover:bg-yellow-500/40 transition-colors duration-500"></div>
                
                {/* 3D Slanted Bezel */}
                <div className="absolute inset-0 bg-neutral-800 -skew-x-12 rounded-lg border-b-4 border-r-4 border-black/40"></div>
                
                {/* Main Gradient Surface */}
                <div className="absolute inset-[1px] bg-gradient-to-br from-yellow-300 via-yellow-500 to-orange-600 -skew-x-12 rounded-lg shadow-inner z-10"></div>
                
                {/* Metallic Inner Mask */}
                <div className="absolute inset-[3px] bg-neutral-900 -skew-x-12 rounded-md flex items-center justify-center overflow-hidden z-20">
                   {/* Animating Light Sweep */}
                   <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </div>

                {/* Text ZE with better styling */}
                <div className="relative flex font-display font-black tracking-tighter -skew-x-12 z-30 transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-[1.1rem] sm:text-[1.3rem] leading-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] translate-x-[1px]">Z</span>
                  <span className="text-yellow-400 text-[1.1rem] sm:text-[1.3rem] leading-none drop-shadow-[0_0_10px_rgba(250,204,21,0.6)] -translate-x-[1px]">E</span>
                </div>

                {/* Mini Sparkle Element - Removed Blur */}
                <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full animate-pulse z-40"></div>
              </div>
              <div className="flex flex-col justify-center min-w-0 pr-1">
                <span className="font-display font-black italic text-lg sm:text-2xl tracking-tighter leading-none truncate uppercase text-glow">ZYNOX ESPORTS</span>
                <div className="flex items-center gap-1 mt-1 truncate">
                  <ShieldAlert className="w-[8px] h-[8px] sm:w-[10px] sm:h-[10px] text-green-500 animate-[pulse_2s_ease-in-out_infinite] shrink-0" />
                  <span className="text-green-500 text-[7px] sm:text-[9px] font-black uppercase tracking-widest leading-none truncate">System Secured</span>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
              <a href="#features" className="hover:text-yellow-500 transition-colors">Features</a>
              <a href="#about" className="hover:text-yellow-500 transition-colors">About</a>
              <a href="#zynox" className="hover:text-yellow-500 transition-colors">Zynox</a>
            </div>
            <motion.a 
              href={apkDownloadLink}
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(236, 72, 153, 0.7)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-pink-500 text-white px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-sm font-bold flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap shadow-[0_0_15px_rgba(236,72,153,0.3)] animate-pulse machine-button"
            >
              <Download size={14} className="sm:hidden" />
              <Download size={16} className="hidden sm:block" />
              <span>DOWNLOAD<span className="hidden sm:inline"> NOW</span></span>
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 flex flex-col items-center text-center overflow-hidden">
        {/* Background Glows (Static to avoid lag) */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-[100px] -z-10" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-yellow-500 text-xs font-black tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(250,204,21,0.2)] animate-pulse">
            <Star size={14} className="fill-yellow-500" />
            Play & Earn Real Rewards
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-[clamp(2.5rem,8vw,6rem)] font-black italic tracking-tighter leading-[0.9] mb-8 max-w-5xl"
        >
          ARENA <span className="text-yellow-500 text-glow inline-block animate-pulse">AR</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-white/50 text-base md:text-xl lg:text-2xl leading-relaxed mb-12 px-4"
        >
          Join the most elite mobile tournaments. Compete with global legends, win real cash, 
          and prove your skills in the ultimate arena.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.a 
            href={apkDownloadLink}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(236, 72, 153, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center justify-center px-10 py-5 font-black text-white bg-pink-500 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(236,72,153,0.3)] animate-pulse machine-button"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            <Download className="mr-3" />
            DOWNLOAD NOW
          </motion.a>
          <a 
            href={telegramLink}
            target="_blank" 
            rel="noopener noreferrer"
            className="px-10 py-5 font-bold text-white bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all inline-flex items-center justify-center cursor-pointer"
          >
            Join Telegram Community
          </a>
        </motion.div>

        {/* Floating Device UI Concept */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 relative px-4 w-full flex justify-center"
        >
          <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/19] bg-[#111] rounded-[30px] sm:rounded-[40px] border-[6px] sm:border-[8px] border-[#222] shadow-[0_0_100px_rgba(250,204,21,0.15)] overflow-hidden">
            {/* Mock App UI */}
            <div className="p-4 h-full flex flex-col gap-4">
              <div className="flex justify-between items-center py-4">
                <div className="w-10 h-10 rounded-full bg-white/10" />
                <div className="h-6 w-24 bg-yellow-500/20 rounded-full" />
              </div>
              <div className="w-full h-40 rounded-2xl border flex items-center justify-center border-yellow-500/30 overflow-hidden relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
                    alt="Free Fire Tournament Poster" 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="relative z-10 w-full h-full p-4 flex flex-col justify-end text-left">
                      <div className="inline-block px-2 py-1 bg-yellow-500 text-black font-black text-[10px] uppercase rounded-sm mb-1 max-w-max tracking-wider">
                          1v1 DUEL
                      </div>
                      <div className="font-display text-lg text-white font-black italic uppercase leading-none text-glow">
                          Battle For Supremacy
                      </div>
                  </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 rounded-2xl bg-white/5 border border-white/5" />
                  <div className="h-24 rounded-2xl bg-white/5 border border-white/5" />
              </div>
              <div className="mt-auto h-16 w-full rounded-2xl bg-green-500 flex items-center justify-center font-bold text-black text-xs">
                  READY TO PLAY
              </div>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-1/2 -left-20 w-40 h-40 bg-yellow-500/20 blur-[60px] rounded-full hidden lg:block" />
          <div className="absolute top-1/2 -right-20 w-40 h-40 bg-orange-500/20 blur-[60px] rounded-full hidden lg:block" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-white/40 text-sm font-medium"
        >
          Powered by <span className="text-white font-bold ml-1">ZYNOX ESPORTS</span>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-black italic mb-4 uppercase">
              REDEFINING <span className="text-yellow-500 text-glow inline-block animate-[pulse_3s_ease-in-out_infinite]">GAMING</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Experience high-action tournaments, fair play, and secure withdrawals. The future of mobile eSports is here.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: <Trophy />, title: "Win Real Cash", desc: "Join paid tournaments and earn rewards directly to your wallet." },
              { icon: <Zap />, title: "Secure Payouts", desc: "Withdraw your winnings safely. Processing may take up to 24 hours." },
              { icon: <Shield />, title: "Anti-Cheat", desc: "Advanced protection powered by ZYNOX ESPORTS to ensure fair play for all." },
              { icon: <Gamepad2 />, title: "Free Fire Exclusive", desc: "Dedicated specifically to the most intense Free Fire tournaments." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants} 
                whileHover={{ 
                  y: -8, 
                  scale: 1.02, 
                  boxShadow: "0 0 25px rgba(250, 204, 21, 0.15)",
                  borderColor: "rgba(250, 204, 21, 0.4)" 
                }}
                className="gaming-card group cursor-pointer"
              >
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 mb-6 transition-colors duration-300 group-hover:bg-yellow-500/20"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    ease: "easeInOut", 
                    repeat: Infinity 
                  }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-500 transition-colors duration-300">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        id="about" 
        className="py-24 px-4"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 rounded bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase">
              The Mission
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-black italic leading-tight uppercase">
              DESIGNED FOR THE <br />
              <span className="text-yellow-500">PRO PLAYER</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed">
              ZYNOX ESPORTS isn't just an app; it's a platform built by gamers for gamers. 
              We provide the ultimate competitive environment for Free Fire players 
              to prove their skills and earn real cash rewards securely.
            </p>
            <ul className="space-y-4">
              {[
                "Optimized for all Android devices",
                "Dedicated 24/7 technical support",
                "Community driven updates & events"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <ChevronRight size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#111] p-2 aspect-video flex items-center justify-center">
                <div className="text-center">
                   <Smartphone size={48} className="text-yellow-500 mx-auto mb-4 animate-bounce" />
                   <div className="font-display font-medium text-white/60">MOBILE PERFORMANCE OPTIMIZED</div>
                </div>
             </div>
             {/* Stats Overlay */}
             <div className="absolute -bottom-6 -left-6 bg-yellow-500 p-4 sm:p-6 rounded-2xl shadow-2xl hidden sm:block">
                <div className="text-black font-black text-2xl sm:text-4xl leading-none">100k+</div>
                <div className="text-black/70 text-[10px] sm:text-sm font-bold uppercase tracking-wider">Active Users</div>
             </div>
             <div className="absolute -top-6 -right-6 bg-white p-4 sm:p-6 rounded-2xl shadow-2xl hidden sm:block">
                <div className="text-black font-black text-2xl sm:text-4xl leading-none">4.9/5</div>
                <div className="text-black/70 text-[10px] sm:text-sm font-bold uppercase tracking-wider">App Rating</div>
             </div>
          </motion.div>
        </div>
      </motion.section>

      {/* How To Play Section */}
      <section className="py-24 px-4 bg-[#0a0a0a] relative overflow-hidden">
        {/* Subtle background element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-black italic mb-4 uppercase">
              HOW IT <span className="text-yellow-500 text-glow inline-block animate-pulse">WORKS</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">From downloading the app to withdrawing your first cash prize in 3 simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent -z-10" />

            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative text-center group"
            >
              <div className="w-24 h-24 mx-auto bg-[#111] border-2 border-white/10 rounded-3xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:border-pink-500/50 transition-colors duration-500">
                <div className="absolute inset-0 bg-pink-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <Smartphone size={36} className="text-white group-hover:text-pink-500 transition-colors relative z-10" />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-pink-500 text-white rounded-full font-black flex items-center justify-center text-sm shadow-[0_0_15px_rgba(236,72,153,0.5)]">1</div>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Download ZYNOX ESPORTS</h3>
              <p className="text-white/50 text-sm px-4">Install the APK on your Android device and create your secure gaming profile in seconds.</p>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative text-center group"
            >
              <div className="w-24 h-24 mx-auto bg-[#111] border-2 border-white/10 rounded-3xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:border-yellow-500/50 transition-colors duration-500">
                <div className="absolute inset-0 bg-yellow-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <Crosshair size={36} className="text-white group-hover:text-yellow-500 transition-colors relative z-10" />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-yellow-500 text-black rounded-full font-black flex items-center justify-center text-sm shadow-[0_0_15px_rgba(250,204,21,0.5)]">2</div>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Join Custom Room</h3>
              <p className="text-white/50 text-sm px-4">Browse upcoming Free Fire tournaments, pay the entry fee using your wallet, and get the Room ID/Password.</p>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="relative text-center group"
            >
               <div className="w-24 h-24 mx-auto bg-[#111] border-2 border-white/10 rounded-3xl flex items-center justify-center mb-6 relative overflow-hidden group-hover:border-green-500/50 transition-colors duration-500">
                <div className="absolute inset-0 bg-green-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <Trophy size={36} className="text-white group-hover:text-green-500 transition-colors relative z-10" />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-green-500 text-black rounded-full font-black flex items-center justify-center text-sm shadow-[0_0_15px_rgba(34,197,94,0.5)]">3</div>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Win Cash & Withdraw</h3>
              <p className="text-white/50 text-sm px-4">Dominate the match, secure your Booyah or top kills, and instantly withdraw your winnings to your bank.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        id="faq" 
        className="py-24 px-4 bg-[#0a0a0a] border-t border-b border-white/5"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-black italic mb-4 uppercase">FREQUENTLY ASKED <span className="text-yellow-500">QUESTIONS</span></h2>
            <p className="text-white/50 max-w-xl mx-auto">Everything you need to know about ZYNOX ESPORTS, our exclusive Free Fire tournaments, and secure payouts.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="gaming-card !p-0 overflow-hidden cursor-pointer">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                  aria-expanded={openFaq === idx}
                >
                  <span className="font-bold text-[15px] sm:text-lg pr-4">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 transition-transform duration-300 ${openFaq === idx ? "rotate-180 bg-yellow-500/10 text-yellow-500" : "text-white/50"}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-white/60 text-sm leading-relaxed border-t border-white/5 mt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Zynox Esports Section */}
      <section 
        ref={zynoxRef}
        id="zynox" 
        className="py-32 px-4 relative overflow-hidden bg-[#fce7f3]"
      >
        {/* Parallax Background Elements */}
        <motion.div 
          style={{ y: zynoxBgY }}
          className="absolute top-0 left-0 w-full h-[150%] bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5 mix-blend-overlay pointer-events-none"
        />
        <motion.div 
          style={{ y: zynoxBgY }}
          className="absolute -top-[20%] left-1/4 w-[500px] h-[500px] bg-pink-400/20 rounded-full blur-[100px] pointer-events-none"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div 
            style={{ y: zynoxContentY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-20 h-20 mx-auto bg-black rounded-3xl flex items-center justify-center text-pink-500 shadow-xl"
            >
               <Users size={40} />
            </motion.div>
            <h2 className="font-display text-4xl md:text-6xl font-black italic text-black leading-tight uppercase">
              ZYNOX ESPORTS
            </h2>
            <p className="text-black/80 text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
              Zynox Esports is a premier gaming organization dedicated to scouting and building 
              the next generation of professional talent. By powering ZYNOX ESPORTS, Zynox bridges 
              the gap between casual play and professional career paths.
            </p>
            <div className="flex flex-wrap justify-center gap-8 pt-8 opacity-70">
              <div className="text-black text-xs font-black tracking-widest uppercase">PRO LEAGUES</div>
              <div className="text-black text-xs font-black tracking-widest uppercase">TALENT SCOUTING</div>
              <div className="text-black text-xs font-black tracking-widest uppercase">EXCLUSIVE COMMUNITY</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-500/10 -z-10" />
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="font-display text-4xl md:text-7xl font-black italic tracking-tighter">
            READY TO <span className="text-yellow-500 text-glow inline-block animate-pulse">CONQUER?</span>
          </h2>
          <motion.a 
            href={apkDownloadLink}
            whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(236, 72, 153, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-4 bg-pink-500 text-white px-8 sm:px-12 py-4 sm:py-6 rounded-2xl font-black text-lg sm:text-2xl relative overflow-hidden group shadow-[0_0_25px_rgba(236,72,153,0.3)] animate-pulse machine-button"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            <Download />
            DOWNLOAD NOW
          </motion.a>
          <div className="flex justify-center gap-6">
             <div className="flex items-center gap-2 text-white/40 text-sm">
                <Shield size={16} /> Secure Download
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-1 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          {/* Social Links */}
          <div className="flex gap-4 mb-8">
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:bg-[#ff0000]/10 hover:text-[#ff0000] hover:scale-110 transition-all duration-300"
              aria-label="YouTube"
            >
              <Youtube size={24} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:bg-[#E1306C]/10 hover:text-[#E1306C] hover:scale-110 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
          </div>

          <div className="text-center text-white/30 text-xs font-medium uppercase tracking-[0.2em] space-y-2">
            <p>© 2026 ZYNOX ESPORTS. All Rights Reserved.</p>
            <p>Developed and Crafted with precision for ZYNOX ESPORTS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

