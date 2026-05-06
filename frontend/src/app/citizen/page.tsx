'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, CheckCircle, AlertTriangle, Plus, LogOut } from 'lucide-react';
import Link from 'next/link';

const complaints = [
  {
    id: 1,
    title: 'Pothole fixed on MG Road',
    category: 'Road Damage',
    status: 'RESOLVED',
    responseTime: '24 hours',
    location: 'MG Road, Sector 12',
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
    date: 'Oct 12, 2026'
  },
  {
    id: 2,
    title: 'Cleared overflowing garbage',
    category: 'Garbage Overflow',
    status: 'RESOLVED',
    responseTime: '12 hours',
    location: 'Central Park Avenue',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
    date: 'Oct 10, 2026'
  },
  {
    id: 3,
    title: 'Broken Streetlight',
    category: 'Streetlight Failure',
    status: 'IN_PROGRESS',
    responseTime: 'Pending',
    location: 'Main Street, Block B',
    image: null,
    date: 'Oct 14, 2026'
  }
];

export default function CitizenDashboard() {
  const [trackingInput, setTrackingInput] = useState('');
  const [trackingResult, setTrackingResult] = useState<{id: string, status: string, update: string, date: string} | null>(null);
  const [trackingError, setTrackingError] = useState('');

  const handleTrack = () => {
    if (!trackingInput) return;
    setTrackingError('');
    setTrackingResult(null);

    const stored = JSON.parse(localStorage.getItem('complaints') || '[]');
    const found = stored.find((c: {id: string, status: string, update: string, date: string}) => c.id === trackingInput.toUpperCase());

    if (found) {
      setTrackingResult(found);
    } else {
      setTrackingError('Invalid Complaint ID. Record not found.');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      
      <header className="mb-8 flex justify-between items-center max-w-5xl mx-auto relative z-10">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            Citizen Portal
          </h1>
          <p className="text-gray-400">Track your community impact and local issues</p>
        </div>
        <div className="flex gap-4">
          <Link href="/report" className="px-6 py-2 bg-purple-600 hover:bg-purple-700 transition rounded-lg font-medium flex items-center gap-2">
            <Plus size={18} /> New Report
          </Link>
          <Link href="/" className="px-4 py-2 glass hover:bg-white/10 transition rounded-lg flex items-center gap-2 text-gray-300">
            <LogOut size={18} />
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold mb-4">Recent Activity in your Area</h2>
          
          {complaints.map((c, i) => (
            <motion.div 
              key={c.id} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-xl border border-white/10"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                    <MapPin size={14} /> {c.location}
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full flex items-center gap-1 font-medium ${
                  c.status === 'RESOLVED' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {c.status === 'RESOLVED' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                  {c.status}
                </span>
              </div>
              
              {c.image && (
                <div className="w-full h-48 rounded-lg overflow-hidden mb-4 relative border border-white/5">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-sm font-medium flex items-center gap-1 drop-shadow-md">
                    <CheckCircle size={16} className="text-green-400" /> Resolution Verified
                  </div>
                </div>
              )}
              
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-1 text-gray-400">
                  <Clock size={16} /> 
                  <span>Response Time: <strong className="text-white">{c.responseTime}</strong></span>
                </div>
                <div className="text-gray-500">
                  Reported: {c.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="space-y-6">
          <div className="glass p-6 rounded-xl border border-white/10">
            <h3 className="font-semibold mb-4 text-gray-300">Your Impact</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <span className="text-gray-400">Total Reports</span>
                <span className="font-bold text-xl">12</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <span className="text-gray-400">Resolved</span>
                <span className="font-bold text-xl text-green-400">10</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Civic Points</span>
                <span className="font-bold text-xl text-purple-400">450</span>
              </div>
            </div>
          </div>
          
          <div className="glass p-6 rounded-xl border border-white/10">
            <h3 className="font-semibold mb-4 text-gray-300">Track a Complaint</h3>
            <div className="flex gap-2 mb-4">
              <input 
                type="text" 
                placeholder="ID (e.g. FX-123456)" 
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500 transition"
              />
              <button onClick={handleTrack} className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm font-medium transition">
                Track
              </button>
            </div>
            {trackingError && <p className="text-red-400 text-sm mb-4">{trackingError}</p>}
            {trackingResult && (
              <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono text-gray-400">{trackingResult.id}</span>
                  <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full font-medium">{trackingResult.status}</span>
                </div>
                <p className="text-sm mb-1">{trackingResult.update}</p>
                <span className="text-xs text-gray-500">{trackingResult.date}</span>
              </motion.div>
            )}
          </div>
          
          <div className="glass p-6 rounded-xl border border-white/10">
             <h3 className="font-semibold mb-4 text-gray-300">Announcements</h3>
             <div className="space-y-4">
               <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                 <p className="text-sm text-blue-200">Water supply in Sector 4 will be interrupted tomorrow from 10 AM to 2 PM due to pipeline maintenance.</p>
               </div>
               <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                 <p className="text-sm text-green-200">Mega tree plantation drive this Sunday at Central Park. Join us!</p>
               </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
