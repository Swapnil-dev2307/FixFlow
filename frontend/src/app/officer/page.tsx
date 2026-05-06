'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, HardHat, CheckCircle, MapPin, AlertCircle, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const initialWorkers = [
  { id: 1, name: 'Amit Patel', status: 'AVAILABLE', location: null },
  { id: 2, name: 'Priya Sharma', status: 'BUSY', location: 'MG Road Water Leak' },
  { id: 3, name: 'Rahul Kumar', status: 'BUSY', location: 'Sector 4 Garbage' },
  { id: 4, name: 'Sneha Gupta', status: 'AVAILABLE', location: null },
  { id: 5, name: 'Vikram Singh', status: 'AVAILABLE', location: null },
  { id: 6, name: 'Neha Reddy', status: 'BUSY', location: 'Streetlight Repair' },
  { id: 7, name: 'Rohan Desai', status: 'AVAILABLE', location: null },
  { id: 8, name: 'Kavita Joshi', status: 'AVAILABLE', location: null },
  { id: 9, name: 'Arjun Mehta', status: 'BUSY', location: 'Drainage Clear' },
  { id: 10, name: 'Pooja Agarwal', status: 'AVAILABLE', location: null },
  { id: 11, name: 'Sanjay Verma', status: 'AVAILABLE', location: null },
  { id: 12, name: 'Anjali Nair', status: 'AVAILABLE', location: null },
  { id: 13, name: 'Karan Shah', status: 'BUSY', location: 'Pothole fixing' },
  { id: 14, name: 'Swati Mishra', status: 'AVAILABLE', location: null },
  { id: 15, name: 'Manish Tiwari', status: 'AVAILABLE', location: null },
  { id: 16, name: 'Ritu Chauhan', status: 'AVAILABLE', location: null },
  { id: 17, name: 'Siddharth Iyer', status: 'AVAILABLE', location: null },
  { id: 18, name: 'Kiran Bhatia', status: 'BUSY', location: 'Pipeline check' },
  { id: 19, name: 'Aakash Menon', status: 'AVAILABLE', location: null },
  { id: 20, name: 'Shruti Das', status: 'AVAILABLE', location: null },
  { id: 21, name: 'Deepak Pillai', status: 'AVAILABLE', location: null },
  { id: 22, name: 'Megha Rao', status: 'AVAILABLE', location: null },
  { id: 23, name: 'Nitin Yadav', status: 'AVAILABLE', location: null },
  { id: 24, name: 'Divya Pandey', status: 'BUSY', location: 'Waste Collection' },
  { id: 25, name: 'Rajesh Kulkarni', status: 'AVAILABLE', location: null },
  { id: 26, name: 'Aarti Kadam', status: 'AVAILABLE', location: null },
  { id: 27, name: 'Sunil Patil', status: 'AVAILABLE', location: null },
  { id: 28, name: 'Monika Jadhav', status: 'AVAILABLE', location: null },
  { id: 29, name: 'Anil Deshmukh', status: 'BUSY', location: 'Road sweeping' },
  { id: 30, name: 'Poonam Kale', status: 'AVAILABLE', location: null },
  { id: 31, name: 'Vivek Joshi', status: 'AVAILABLE', location: null },
  { id: 32, name: 'Smita Wagh', status: 'AVAILABLE', location: null },
  { id: 33, name: 'Vishal More', status: 'AVAILABLE', location: null },
  { id: 34, name: 'Rupali Pawar', status: 'BUSY', location: 'Park maintenance' },
  { id: 35, name: 'Suresh Shinde', status: 'AVAILABLE', location: null },
  { id: 36, name: 'Anita Gaikwad', status: 'AVAILABLE', location: null },
  { id: 37, name: 'Ganesh Bhosale', status: 'AVAILABLE', location: null },
  { id: 38, name: 'Supriya Kadam', status: 'AVAILABLE', location: null },
  { id: 39, name: 'Santosh Chavan', status: 'AVAILABLE', location: null },
  { id: 40, name: 'Vaishali Salunke', status: 'BUSY', location: 'Traffic light fix' },
  { id: 41, name: 'Rahul Sharma', status: 'AVAILABLE', location: null },
  { id: 42, name: 'Priya Verma', status: 'AVAILABLE', location: null }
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

export default function OfficerDashboard() {
  const router = useRouter();
  
  const [workers, setWorkers] = useState(initialWorkers);
  
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    if (localStorage.getItem('userRole') !== 'OFFICER') {
      router.push('/login');
    } else {
      const stored = JSON.parse(localStorage.getItem('complaints') || '[]');
      const pending = stored.filter((c: {status: string}) => c.status === 'PENDING');
      setComplaints(pending);
    }
  }, [router]);

  const assignTask = (complaintId: string, workerId: number) => {
    const c = complaints.find(x => x.id === complaintId);
    if (!c) return;
    
    setWorkers(workers.map(w => w.id === workerId ? { ...w, status: 'BUSY', location: c.title } : w));
    setComplaints(complaints.filter(x => x.id !== complaintId));

    const stored = JSON.parse(localStorage.getItem('complaints') || '[]');
    const updated = stored.map((item: {id: string, [key: string]: string | number}) => {
      if (item.id === complaintId) {
        return {
          ...item,
          status: 'IN_PROGRESS',
          update: 'A worker has been assigned to your issue.',
          workerId: workerId
        };
      }
      return item;
    });
    localStorage.setItem('complaints', JSON.stringify(updated));
  };

  const busyCount = workers.filter(w => w.status === 'BUSY').length;
  const availableCount = workers.length - busyCount;

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8">
      <header className="mb-8 flex justify-between items-center max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            Officer Dispatch Center
          </h1>
          <p className="text-gray-400">Manage field staff, view analytics, and assign tasks</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 transition rounded-lg text-sm font-medium">
            IoT Dashboard
          </Link>
          <button onClick={() => { localStorage.removeItem('userRole'); router.push('/login'); }} className="px-4 py-2 glass hover:bg-white/10 transition rounded-lg flex items-center gap-2 text-gray-300">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      {/* KPIs */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-xl border border-white/10">
          <h3 className="text-gray-400 mb-1 flex items-center gap-2"><AlertCircle size={16}/> Pending Complaints</h3>
          <p className="text-3xl font-bold">{complaints.length}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-xl border border-white/10">
          <h3 className="text-gray-400 mb-1 flex items-center gap-2"><Users size={16}/> Available Workers</h3>
          <p className="text-3xl font-bold text-green-400">{availableCount}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-xl border border-white/10">
          <h3 className="text-gray-400 mb-1 flex items-center gap-2"><HardHat size={16}/> Busy Workers</h3>
          <p className="text-3xl font-bold text-red-400">{busyCount}</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Charts and Assignments Column */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-6 rounded-xl border border-white/10">
            <h2 className="text-xl font-semibold mb-6">Issues by Category</h2>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value" stroke="none">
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
          
          <div className="glass p-6 rounded-xl border border-white/10">
            <h2 className="text-xl font-semibold mb-6">Avg Resolution (Hrs)</h2>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resolutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} />
                  <YAxis stroke="#a1a1aa" fontSize={12} />
                  <Tooltip cursor={{fill: '#27272a'}} contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px' }} />
                  <Bar dataKey="time" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="md:col-span-2 glass p-6 rounded-xl border border-white/10">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2"><AlertCircle className="text-red-400" /> Pending Assignments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {complaints.length === 0 ? (
                <p className="text-gray-400">No pending complaints to assign.</p>
              ) : complaints.map(c => (
                <div key={c.id} className="p-4 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-mono text-blue-400">{c.id}</span>
                      <h4 className="font-medium mt-1">{c.title}</h4>
                    </div>
                    <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded-full ${c.severity === 'HIGH' ? 'bg-red-500/20 text-red-400' : c.severity === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                      {c.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-4 flex items-center gap-1"><MapPin size={14} /> {c.address}</p>
                  <div className="flex items-center gap-2">
                    <select id={`assign-${c.id}`} className="flex-1 bg-[#18181b] border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none">
                      <option value="">Select Worker...</option>
                      {workers.filter(w => w.status === 'AVAILABLE').map(w => (
                        <option key={w.id} value={w.id}>{w.name}</option>
                      ))}
                    </select>
                    <button onClick={() => {
                      const sel = document.getElementById(`assign-${c.id}`) as HTMLSelectElement;
                      if(sel.value) assignTask(c.id, parseInt(sel.value));
                    }} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition">
                      Assign
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Field Workers Sidebar */}
        <div className="glass p-6 rounded-xl border border-white/10 flex flex-col h-[850px]">
          <h2 className="text-xl font-semibold mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HardHat className="text-yellow-500" /> Field Roster
            </div>
            <span className="text-sm bg-white/10 px-2 py-1 rounded-full">{workers.length} Total</span>
          </h2>
          <div className="space-y-3 overflow-y-auto pr-2 flex-1">
            {workers.map(w => (
              <div key={w.id} className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between transition hover:bg-white/10">
                <div>
                  <h4 className="font-medium text-sm">{w.name}</h4>
                  <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                    {w.status === 'BUSY' ? <MapPin size={12} className="text-red-400"/> : <CheckCircle size={12} className="text-green-400"/>}
                    {w.status === 'BUSY' ? <span className="truncate w-32 inline-block">{w.location}</span> : 'Available'}
                  </div>
                </div>
                <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded-full ${w.status === 'AVAILABLE' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {w.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
