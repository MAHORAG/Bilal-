import { useState, useEffect } from 'react';
import { Dashboard } from './components/dashboard/Dashboard';
import { CourseMap } from './components/map/CourseMap';
import { MaintenanceList } from './components/maintenance/MaintenanceList';
import { WorkersList } from './components/workers/WorkersList';
import { SprinklerDetail } from './components/map/SprinklerDetail';
import { useAppStore } from './store/useAppStore';
import { Home, Map as MapIcon, ClipboardList, Users as UsersIcon, Bell, LocateFixed } from 'lucide-react';
import { Sprinkler } from './types';
import { motion } from 'motion/react';
import { cn } from './lib/utils';
import { Toaster, toast } from 'react-hot-toast';

export default function App() {
  const { sprinklers, tasks, workers, weather, updateSprinklerStatus, updateTaskStatus } = useAppStore();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'map' | 'tasks' | 'workers'>('dashboard');
  const [selectedSprinkler, setSelectedSprinkler] = useState<Sprinkler | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setIsLoggedIn(true);
  };

  // Track User Location
  useEffect(() => {
    if ('geolocation' in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.error('Geolocation error:', error),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  // Find nearest sprinkler
  const getNearestSprinkler = () => {
    if (!userLocation) return null;
    let minDistance = Infinity;
    let nearest = null;

    sprinklers.forEach(s => {
      const dist = Math.sqrt(Math.pow(s.lat - userLocation[0], 2) + Math.pow(s.lng - userLocation[1], 2));
      if (dist < minDistance) {
        minDistance = dist;
        nearest = { ...s, distance: Math.round(dist * 111320) }; // Approx meters
      }
    });
    return nearest;
  };

  const nearest = getNearestSprinkler();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-golf-soft flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white w-full max-w-md p-10 rounded-[48px] shadow-2xl border border-emerald-100"
        >
          <div className="flex flex-col items-center text-center space-y-4">
             <div className="w-20 h-20 bg-golf-primary rounded-[32px] flex items-center justify-center text-white shadow-xl shadow-emerald-900/40 rotate-12">
                <MapIcon size={40} />
             </div>
             <div className="pt-4">
                <h2 className="text-3xl font-black text-golf-dark tracking-tighter uppercase">Royal Irrigation</h2>
                <p className="text-gray-500 font-medium">Golf dar Es Salam Management</p>
             </div>
          </div>

          <form onSubmit={handleLogin} className="mt-10 space-y-4">
             <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                <input 
                   type="email" 
                   required
                   placeholder="keeper@golfdesalam.ma"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-3xl outline-none focus:ring-4 focus:ring-golf-primary/10 transition-all font-medium"
                />
             </div>
             <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Access Code</label>
                <input 
                   type="password" 
                   defaultValue="••••••"
                   className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-3xl outline-none focus:ring-4 focus:ring-golf-primary/10 transition-all font-medium"
                />
             </div>
             <button 
                type="submit"
                className="w-full py-4 bg-golf-primary text-white font-bold rounded-3xl shadow-lg shadow-emerald-900/20 hover:bg-golf-dark transition-all active:scale-[0.98] mt-4"
             >
                Enter Control Panel
             </button>
          </form>
          <p className="mt-8 text-center text-xs text-gray-400 font-medium unselectable">
            Secure cloud access for Dar Es Salam staff only
          </p>
        </motion.div>
      </div>
    );
  }

  const filteredSprinklers = sprinklers.filter(s => 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSprinklerClick = (s: Sprinkler) => {
    setSelectedSprinkler(s);
  };

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'map', label: 'Course', icon: MapIcon },
    { id: 'tasks', label: 'Tasks', icon: ClipboardList },
    { id: 'workers', label: 'Staff', icon: UsersIcon },
  ];

  return (
    <div className="min-h-screen bg-golf-soft pb-32">
      {/* Top Bar */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-[1000] px-6 py-4 flex items-center justify-between border-b border-emerald-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-golf-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-900/20">
             <MapIcon size={24} />
          </div>
          <h1 className="text-xl font-black text-golf-dark tracking-tight leading-none uppercase">Royal Irrigation</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-500 hover:text-golf-primary hover:bg-emerald-50 transition-all relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm cursor-pointer overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Admin&background=166534&color=fff" alt="Avatar" />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-8">
        {activeTab === 'dashboard' && <Dashboard sprinklers={sprinklers} tasks={tasks} weather={weather} />}
        
        {activeTab === 'map' && (
          <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-golf-dark">Live Course Layout</h2>
                <div className="flex gap-2">
                   {nearest && (
                     <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="px-4 py-1 bg-blue-600 text-white rounded-full text-xs font-bold shadow-md flex items-center gap-2"
                     >
                        <LocateFixed size={14}/> Nearest: {nearest.id} ({nearest.distance}m)
                     </motion.div>
                   )}
                   <span className="px-3 py-1 bg-white rounded-full text-xs font-bold border border-gray-100 shadow-sm flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-golf-accent animate-pulse"></div>
                      Online
                   </span>
                </div>
             </div>
             <div className="bg-white p-3 rounded-2xl shadow-sm border border-emerald-100 flex gap-3">
                <div className="flex-1 relative">
                   <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                      <MapIcon size={18} />
                   </div>
                   <input 
                      type="text" 
                      placeholder="Search Sprinkler ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-golf-primary/20 outline-none transition-all"
                   />
                </div>
                <button className="px-4 py-2 bg-golf-primary text-white rounded-xl text-xs font-bold hover:bg-golf-dark transition-all shadow-sm">
                   Find Nearest
                </button>
             </div>
             <CourseMap 
               sprinklers={filteredSprinklers} 
               onSprinklerClick={handleSprinklerClick}
               userLocation={userLocation}
             />
          </div>
        )}

        {activeTab === 'tasks' && <MaintenanceList tasks={tasks} onTaskUpdate={updateTaskStatus} />}
        
        {activeTab === 'workers' && <WorkersList workers={workers} />}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[1000] w-[90%] max-w-lg bg-golf-dark/90 backdrop-blur-xl rounded-[32px] p-2 shadow-2xl border border-white/10">
        <ul className="flex justify-between items-center px-2">
          {navItems.map((item) => (
            <li key={item.id} className="flex-1">
              <button
                onClick={() => setActiveTab(item.id as any)}
                className={cn(
                  "w-full flex flex-col items-center gap-1.5 py-3 rounded-3xl transition-all relative overflow-hidden group",
                  activeTab === item.id ? "text-white" : "text-white/50 hover:text-white/80"
                )}
              >
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="nav-glow"
                    className="absolute inset-0 bg-golf-accent/20 z-0"
                  />
                )}
                <item.icon size={22} className={cn("relative z-10 transition-transform", activeTab === item.id && "scale-110")} />
                <span className="text-[10px] font-bold uppercase tracking-widest relative z-10">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sprinkler Detail Modal */}
      <SprinklerDetail
        sprinkler={selectedSprinkler}
        onClose={() => setSelectedSprinkler(null)}
        onStatusChange={(status) => {
          if (selectedSprinkler) {
            updateSprinklerStatus(selectedSprinkler.id, status);
            setSelectedSprinkler({ ...selectedSprinkler, status });
            if (status === 'Broken') {
              toast.error(`ALERT: Sprinkler ${selectedSprinkler.id} marked as BROKEN!`, {
                duration: 5000,
                position: 'top-center',
              });
            } else if (status === 'Working') {
               toast.success(`Sprinkler ${selectedSprinkler.id} is now operational.`);
            }
          }
        }}
      />
      <Toaster />
    </div>
  );
}
