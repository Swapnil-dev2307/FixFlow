'use client';
import { motion } from 'framer-motion';
import { Shield, Activity, Zap, ArrowRight, BarChart3, Bot, Map, UploadCloud, Smartphone } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white relative overflow-hidden">
      {/* Background Image with reduced opacity */}
      <div className="absolute inset-0 z-0 bg-[url('/mira_bhayandar.jpg')] bg-cover bg-center opacity-20 pointer-events-none" />
      
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] z-0" />

      {/* Navbar */}
      <nav className="glass fixed top-0 w-full z-50 flex items-center justify-between px-8 py-4">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 flex items-center gap-2">
          <Activity className="text-blue-400" /> FixFlow
        </div>
        <div className="hidden md:flex items-center gap-6">
          <Link href="#features" className="hover:text-blue-400 transition">Features</Link>
          <Link href="/dashboard" className="hover:text-blue-400 transition">IoT Dashboard</Link>
          <Link href="/citizen" className="hover:text-blue-400 transition">Citizens</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="px-4 py-2 rounded-md hover:bg-white/10 transition">Log In</Link>
          <Link href="/register" className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition font-medium">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-center lg:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6"
          >
            Transforming Smart City <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500">
              Governance with IoT & AI
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto lg:mx-0"
          >
            FixFlow empowers municipal authorities and citizens with real-time IoT sensor data, AI-powered issue categorization, and seamless workflow management.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center lg:justify-start gap-4"
          >
            <Link href="/dashboard" className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold flex items-center gap-2">
              Launch Dashboard <ArrowRight size={18} />
            </Link>
            <Link href="/report" className="px-8 py-3 rounded-full glass hover:bg-white/10 transition font-semibold">
              Report an Issue
            </Link>
          </motion.div>
        </div>

        {/* Hero Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex-1 w-full relative"
        >
          <div className="glass rounded-xl p-4 border border-white/10 shadow-2xl relative">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <Shield className="text-blue-400 mb-2" />
                <h3 className="text-sm text-gray-400">Active Issues</h3>
                <p className="text-2xl font-bold">1,248</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <Zap className="text-yellow-400 mb-2" />
                <h3 className="text-sm text-gray-400">IoT Sensors</h3>
                <p className="text-2xl font-bold">452 Live</p>
              </div>
            </div>
            <div className="mt-4 bg-white/5 p-4 rounded-lg border border-white/5 h-32 flex items-end gap-2">
              {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm"
                ></motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-20 px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features for Smart Cities</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to monitor, manage, and resolve civic issues efficiently.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Bot size={24} className="text-purple-400" />, title: "AI Categorization", desc: "Automatically prioritize and categorize complaints using machine learning models." },
            { icon: <Activity size={24} className="text-blue-400" />, title: "Real-time IoT Telemetry", desc: "Live integration with water, waste, and air sensors across the city." },
            { icon: <Map size={24} className="text-green-400" />, title: "Geo-tagged Reports", desc: "Pinpoint exact problem locations with precise GPS coordinates." },
            { icon: <BarChart3 size={24} className="text-yellow-400" />, title: "Predictive Analytics", desc: "Forecast infrastructure failures before they impact citizens." },
            { icon: <Smartphone size={24} className="text-pink-400" />, title: "Citizen App", desc: "Seamless mobile experience for residents to track their requests." },
            { icon: <UploadCloud size={24} className="text-cyan-400" />, title: "Cloud Synced", desc: "Instantly synchronizes data across all municipal departments." }
          ].map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass p-6 rounded-xl hover:bg-white/5 transition">
              <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-4 border border-white/10">
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 text-xl font-bold mb-4 md:mb-0 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            <Activity className="text-blue-400" /> FixFlow
          </div>
          <p className="text-gray-500 text-sm">© 2026 FixFlow Smart City Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
