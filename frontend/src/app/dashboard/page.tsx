'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Activity, Zap, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';

const dummyData = [
  { time: '10:00', waste: 40, water: 24, air: 65 },
  { time: '11:00', waste: 45, water: 28, air: 59 },
  { time: '12:00', waste: 60, water: 30, air: 80 },
  { time: '13:00', waste: 65, water: 25, air: 85 },
  { time: '14:00', waste: 75, water: 45, air: 90 },
  { time: '15:00', waste: 85, water: 40, air: 75 },
];

const categoryData = [
  { name: 'Road Damage', value: 450 },
  { name: 'Garbage', value: 320 },
  { name: 'Water Leak', value: 210 },
  { name: 'Streetlight', value: 150 },
];
const COLORS = ['#3b82f6', '#f43f5e', '#10b981', '#f59e0b'];

const resolutionData = [
  { name: 'Mon', time: 24 },
  { name: 'Tue', time: 18 },
  { name: 'Wed', time: 22 },
  { name: 'Thu', time: 15 },
  { name: 'Fri', time: 12 },
  { name: 'Sat', time: 28 },
  { name: 'Sun', time: 20 },
];

export default function Dashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [complaints] = useState([
    { id: 1, title: 'Main Street Water Leak', status: 'PENDING', severity: 'HIGH' },
    { id: 2, title: 'Broken Streetlight', status: 'RESOLVED', severity: 'LOW' },
    { id: 3, title: 'Overflowing Bin - Sector 4', status: 'IN_PROGRESS', severity: 'MEDIUM' },
    { id: 4, title: 'Pothole on Highway', status: 'ASSIGNED', severity: 'HIGH' },
    { id: 5, title: 'Illegal Dumping', status: 'PENDING', severity: 'MEDIUM' },
  ]);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'ADMIN' && role !== 'OFFICER') {
      router.push('/login');
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  if (!isAuthorized) {
    return <div className="min-h-screen bg-[#09090b] text-white flex items-center justify-center">Verifying credentials...</div>;
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8 overflow-x-hidden">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            Admin Command Center
          </h1>
          <p className="text-gray-400">Real-time city analytics & issue monitoring</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/officer" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition rounded-lg text-sm font-medium">
            Dispatch Center
          </Link>
          <div className="glass px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Online
          </div>
          <button onClick={() => { localStorage.removeItem('userRole'); router.push('/login'); }} className="px-4 py-2 bg-red-500/20 text-red-400 hover:bg-red-500/30 transition rounded-lg text-sm font-medium">
            Logout
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-xl border border-white/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-500/20 rounded-lg"><AlertTriangle className="text-red-400" /></div>
            <span className="text-red-400 font-medium">+12%</span>
          </div>
          <h3 className="text-gray-400 mb-1">Active Complaints</h3>
          <p className="text-3xl font-bold">142</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-xl border border-white/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-500/20 rounded-lg"><Zap className="text-blue-400" /></div>
            <span className="text-green-400 font-medium">98% uptime</span>
          </div>
          <h3 className="text-gray-400 mb-1">IoT Sensors Active</h3>
          <p className="text-3xl font-bold">4,192</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-xl border border-white/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-500/20 rounded-lg"><CheckCircle className="text-green-400" /></div>
            <span className="text-green-400 font-medium">+24%</span>
          </div>
          <h3 className="text-gray-400 mb-1">Issues Resolved (Today)</h3>
          <p className="text-3xl font-bold">89</p>
        </motion.div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 glass p-6 rounded-xl border border-white/10">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2"><Activity size={20}/> Sensor Telemetry</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dummyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="time" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Legend />
                <Line type="monotone" name="Waste Level %" dataKey="waste" stroke="#f43f5e" strokeWidth={2} dot={{r:4}} />
                <Line type="monotone" name="Water Flow rate" dataKey="water" stroke="#3b82f6" strokeWidth={2} dot={{r:4}} />
                <Line type="monotone" name="Air AQI" dataKey="air" stroke="#10b981" strokeWidth={2} dot={{r:4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <h2 className="text-xl font-semibold mb-6">Issues by Category</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px' }} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Secondary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-xl border border-white/10">
          <h2 className="text-xl font-semibold mb-6">Average Resolution Time (Hours)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resolutionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip cursor={{fill: '#27272a'}} contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="time" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10 flex flex-col">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2"><Shield size={20}/> Live Complaints Feed</h2>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 max-h-[300px]">
            {complaints.map((c) => (
              <div key={c.id} className="p-4 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">{c.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    c.severity === 'HIGH' ? 'bg-red-500/20 text-red-400' :
                    c.severity === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>{c.severity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={14} /> {c.status}
                  </div>
                  <button className="text-xs text-blue-400 hover:underline">Assign</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
