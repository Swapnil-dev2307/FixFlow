'use client';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { HardHat, CheckCircle, MapPin, Clock, LogOut, Camera } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function WorkerDashboard() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [proofImage, setProofImage] = useState<string | null>(null);

  const [currentTask, setCurrentTask] = useState<{id:string, title:string, address:string, time:string} | null>(null);
  const [history, setHistory] = useState<{id:string, title:string, date:string}[]>([]);

  useEffect(() => {
    if (localStorage.getItem('userRole') !== 'WORKER') {
      router.push('/login');
    } else {
      const stored = JSON.parse(localStorage.getItem('complaints') || '[]');
      const assigned = stored.find((c: {status: string, workerId: number, id: string, title: string, address: string}) => c.status === 'IN_PROGRESS' && c.workerId === 1);
      if (assigned) {
        setCurrentTask({
          id: assigned.id,
          title: assigned.title,
          address: assigned.address || 'Unknown Location',
          time: 'Assigned recently'
        });
      }
      
      const resolved = stored.filter((c: {status: string, workerId: number}) => c.status === 'RESOLVED' && c.workerId === 1);
      setHistory(resolved.map((r: {id: string, title: string, date: string}) => ({
        id: r.id, title: r.title, date: r.date
      })));
    }
  }, [router]);

  const markResolved = () => {
    if (!currentTask) return;
    setHistory([{ id: currentTask.id, title: currentTask.title, date: 'Just now' }, ...history]);
    const resolvedId = currentTask.id;
    setCurrentTask(null);
    setProofImage(null);

    const stored = JSON.parse(localStorage.getItem('complaints') || '[]');
    const updated = stored.map((item: {id: string, [key: string]: string | number}) => {
      if (item.id === resolvedId) {
        return {
          ...item,
          status: 'RESOLVED',
          update: 'Issue has been successfully resolved and proof uploaded.',
          date: 'Just now'
        };
      }
      return item;
    });
    localStorage.setItem('complaints', JSON.stringify(updated));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProofImage(url);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8">
      <header className="mb-8 flex justify-between items-center max-w-4xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            Worker Portal
          </h1>
          <p className="text-gray-400">Welcome back, John</p>
        </div>
        <button onClick={() => { localStorage.removeItem('userRole'); router.push('/login'); }} className="px-4 py-2 glass hover:bg-white/10 transition rounded-lg flex items-center gap-2 text-gray-300">
          <LogOut size={18} /> Logout
        </button>
      </header>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold flex items-center gap-2"><HardHat className="text-yellow-500" /> Current Assignment</h2>
          
          {currentTask ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-6 rounded-xl border border-yellow-500/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500" />
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-mono text-yellow-400 bg-yellow-500/10 px-2 py-1 rounded">{currentTask.id}</span>
                <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={12}/> {currentTask.time}</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{currentTask.title}</h3>
              <p className="text-gray-300 mb-6 flex items-center gap-2"><MapPin size={18} className="text-red-400"/> {currentTask.address}</p>
              
              {proofImage && (
                <div className="w-full h-32 rounded-lg overflow-hidden mb-4 border border-white/10">
                  <img src={proofImage} className="w-full h-full object-cover" alt="Proof Preview" />
                </div>
              )}
              
              <div className="flex gap-4">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  className="hidden" 
                  accept="image/*" 
                />
                <button onClick={() => fileInputRef.current?.click()} className="flex-1 bg-white/5 border border-white/10 hover:bg-white/10 py-3 rounded-lg flex items-center justify-center gap-2 transition text-sm">
                  <Camera size={18} /> Upload Proof
                </button>
                <button onClick={markResolved} className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-lg flex items-center justify-center gap-2 transition font-medium text-sm">
                  <CheckCircle size={18} /> Mark Resolved
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="glass p-8 rounded-xl border border-white/10 text-center text-gray-400">
              <CheckCircle size={48} className="mx-auto mb-4 text-green-500/50" />
              <p>You have no active assignments.</p>
              <p className="text-sm mt-2">Stand by for dispatch from the Officer.</p>
            </div>
          )}
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2"><CheckCircle className="text-green-400" /> Resolution Record</h2>
          <div className="space-y-4">
            {history.map((h, i) => (
              <div key={i} className="p-4 bg-white/5 rounded-lg border border-white/5 flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-200">{h.title}</h4>
                  <span className="text-xs font-mono text-gray-500 mt-1 block">{h.id}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded-full font-medium">Completed</span>
                  <p className="text-xs text-gray-500 mt-2">{h.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
