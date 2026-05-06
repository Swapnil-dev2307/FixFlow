'use client';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'officer@fixflow.com') {
      localStorage.setItem('userRole', 'OFFICER');
      router.push('/officer');
    } else if (email === 'worker@fixflow.com') {
      localStorage.setItem('userRole', 'WORKER');
      router.push('/worker');
    } else {
      localStorage.setItem('userRole', 'CITIZEN');
      router.push('/citizen');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-8 rounded-2xl w-full max-w-md z-10 border border-white/10 shadow-2xl">
        <div className="flex items-center gap-2 justify-center mb-8 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
          <Activity className="text-blue-400" /> FixFlow
        </div>
        
        <h2 className="text-2xl font-semibold mb-2 text-center">Welcome Back</h2>
        <div className="text-center text-xs text-gray-400 mb-6 space-y-1">
          <p>Hint: <strong>officer@fixflow.com</strong> (Officer Dash)</p>
          <p><strong>worker@fixflow.com</strong> (Worker Dash)</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition"
              required
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition mt-4">
            Sign In
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm text-gray-400">
          Don&apos;t have an account? <Link href="/register" className="text-blue-400 hover:underline">Get Started</Link>
        </p>
      </motion.div>
    </div>
  );
}
