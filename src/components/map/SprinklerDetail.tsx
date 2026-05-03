import React from 'react';
import { Sprinkler } from '../../types';
import { Droplet, Info, History, CheckCircle, AlertOctagon, X, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface SprinklerDetailProps {
  sprinkler: Sprinkler | null;
  onClose: () => void;
  onStatusChange: (status: Sprinkler['status']) => void;
}

export const SprinklerDetail: React.FC<SprinklerDetailProps> = ({ sprinkler, onClose, onStatusChange }) => {
  if (!sprinkler) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-end justify-center pointer-events-none p-4 md:p-8">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
        />
        
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white w-full max-w-xl rounded-t-[40px] md:rounded-[40px] shadow-2xl pointer-events-auto relative overflow-hidden"
        >
          <div className="absolute top-4 right-4 z-10">
            <button onClick={onClose} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Header Image */}
          <div className="h-48 md:h-64 bg-golf-primary relative flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             {sprinkler.imageUrl ? (
               <img src={sprinkler.imageUrl} className="w-full h-full object-cover" alt="Sprinkler" />
             ) : (
                <div className="text-white flex flex-col items-center gap-2 opacity-80">
                  <Droplet size={48} />
                  <span className="font-semibold uppercase tracking-widest text-xs">No Recent Image</span>
                </div>
             )}
             <button className="absolute bottom-4 right-4 p-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl text-white hover:bg-white/40 transition-all group">
                <Camera size={20} />
             </button>
             <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-medium opacity-80">{sprinkler.zone} • Hole {sprinkler.hole}</p>
                <h2 className="text-3xl font-bold">Sprinkler {sprinkler.id}</h2>
             </div>
          </div>

          <div className="p-8 space-y-8 max-h-[60vh] overflow-y-auto">
            {/* Status Section */}
            <div className="flex gap-4">
               {[
                 { id: 'Working', label: 'Healthy', icon: CheckCircle, color: 'text-green-600 bg-green-50 border-green-200' },
                 { id: 'Maintenance', label: 'Checkup', icon: Info, color: 'text-orange-600 bg-orange-50 border-orange-200' },
                 { id: 'Broken', label: 'Issue', icon: AlertOctagon, color: 'text-red-600 bg-red-50 border-red-200' },
               ].map((opt) => (
                 <button
                   key={opt.id}
                   onClick={() => onStatusChange(opt.id as any)}
                   className={cn(
                     "flex-1 p-4 rounded-3xl border-2 transition-all flex flex-col items-center gap-2",
                     sprinkler.status === opt.id ? opt.color : "bg-gray-50 border-gray-100 text-gray-400 opacity-60 hover:opacity-100"
                   )}
                 >
                   <opt.icon size={24} />
                   <span className="text-xs font-bold uppercase">{opt.label}</span>
                 </button>
               ))}
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-500 font-bold uppercase">Current Flow</p>
                <p className="text-2xl font-black text-golf-dark mt-1">{sprinkler.flowRate} <span className="text-sm font-medium opacity-60">L/min</span></p>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-500 font-bold uppercase">Water Usage</p>
                <p className="text-2xl font-black text-golf-dark mt-1">{sprinkler.waterUsage} <span className="text-sm font-medium opacity-60">L (24h)</span></p>
              </div>
            </div>

            {/* History Link */}
            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2 tracking-tight">
                <History size={20} className="text-golf-primary"/> Maintenance History
              </h3>
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-10 bg-golf-accent rounded-full"></div>
                  <div>
                    <p className="text-sm font-bold">Standard Checkup</p>
                    <p className="text-xs text-gray-500">2 days ago • Ahmed Saidi</p>
                  </div>
                </div>
              </div>
              <button className="w-full py-4 bg-golf-primary text-white font-bold rounded-2xl shadow-lg shadow-emerald-900/20 hover:bg-golf-dark transition-all active:scale-[0.98]">
                Start Repair Session
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
