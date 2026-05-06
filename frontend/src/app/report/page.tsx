'use client';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, MapPin, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function ReportIssue() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Garbage Overflow');
  const [description, setDescription] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [locationStatus, setLocationStatus] = useState('Click to Detect GPS');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const detectLocation = () => {
    setLocationStatus('Detecting...');
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationStatus(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        },
        () => {
          setLocationStatus('Access denied or unavailable');
        }
      );
    } else {
      setLocationStatus('Not supported by browser');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `FX-${Math.floor(100000 + Math.random() * 900000).toString()}`;
    
    const stored = JSON.parse(localStorage.getItem('complaints') || '[]');
    stored.push({
      id,
      title,
      category,
      description,
      address: locationStatus.includes('Click') ? 'Unknown Location' : locationStatus,
      severity: category.includes('Damage') || category.includes('Leakage') ? 'HIGH' : category.includes('Overflow') ? 'LOW' : 'MEDIUM',
      status: 'PENDING',
      update: 'Complaint received and queued for review.',
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem('complaints', JSON.stringify(stored));

    setTrackingId(id);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-8 relative">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-10 rounded-2xl max-w-md w-full text-center border border-white/10 shadow-2xl relative z-10">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Report Submitted!</h2>
          <p className="text-gray-400 mb-6">Your civic issue has been successfully logged.</p>
          
          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-400 mb-1">Your Tracking ID</p>
            <p className="text-2xl font-mono font-bold tracking-wider text-blue-400">{trackingId}</p>
          </div>
          
          <Link href="/citizen" className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition">
            Return to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-8">
        <ArrowLeft size={20} /> Back to Home
      </Link>
      
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-8 rounded-2xl border border-white/10 shadow-2xl">
          <h1 className="text-3xl font-bold mb-2">Report an Issue</h1>
          <p className="text-gray-400 mb-8">Help us keep the city clean and functional by reporting civic issues.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Issue Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Broken Streetlight"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#18181b] border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition"
                >
                  <option>Garbage Overflow</option>
                  <option>Water Leakage</option>
                  <option>Air Pollution</option>
                  <option>Road Damage</option>
                  <option>Streetlight Failure</option>
                  <option>Drainage Problems</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-1">Description</label>
              <textarea 
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide details about the issue..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition resize-none"
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Upload Photo</label>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  className="hidden" 
                  accept="image/*" 
                />
                <div 
                  onClick={() => fileInputRef.current?.click()} 
                  className="h-32 border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:bg-white/5 transition cursor-pointer relative overflow-hidden"
                >
                  {imagePreview ? (
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <>
                      <Upload size={24} className="mb-2" />
                      <span className="text-sm">Click to upload image</span>
                    </>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Location</label>
                <div 
                  onClick={detectLocation}
                  className={`h-32 rounded-lg flex flex-col items-center justify-center transition cursor-pointer border ${
                    locationStatus.includes('.') || locationStatus.includes('denied')
                      ? 'bg-white/5 border-white/10'
                      : 'bg-blue-600/10 border-blue-500/30 hover:bg-blue-600/20 text-blue-300'
                  }`}
                >
                  <MapPin size={24} className={locationStatus.includes('.') ? "mb-2 text-green-400" : "mb-2"} />
                  <span className="text-sm font-medium px-4 text-center">{locationStatus}</span>
                  {locationStatus.includes('.') && <span className="text-xs mt-1 text-green-400 font-semibold">GPS Acquired</span>}
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button type="submit" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition">
                Submit Report
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
