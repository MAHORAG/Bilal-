import React from 'react';
import { motion } from 'motion/react';
import { Droplets, AlertTriangle, Users, Wind, Thermometer, Droplet, CheckCircle2, Settings } from 'lucide-react';
import { Sprinkler, MaintenanceTask, WeatherData } from '../../types';

interface DashboardProps {
  sprinklers: Sprinkler[];
  tasks: MaintenanceTask[];
  weather: WeatherData;
}

export const Dashboard: React.FC<DashboardProps> = ({ sprinklers, tasks, weather }) => {
  const brokenCount = sprinklers.filter(s => s.status === 'Broken').length;
  const maintenanceCount = sprinklers.filter(s => s.status === 'Maintenance').length;
  const totalWater = sprinklers.reduce((acc, s) => acc + s.waterUsage, 0);

  // AI Irrigation Logic
  const getAITip = () => {
    if (weather.temp > 30 && weather.humidity < 40) {
      return {
        title: "High Heat Alert",
        message: "Temperature exceeded 30°C with low humidity. Recommend increasing watering duration to 10 minutes per zone to prevent turf stress.",
        type: 'warning'
      };
    }
    if (weather.humidity > 80) {
      return {
        title: "High Humidity",
        message: "Moisture levels are high. Consider reducing irrigation to avoid fungal development.",
        type: 'info'
      };
    }
    return {
      title: "Optimal Conditions",
      message: "Weather conditions are stable. Maintain standard irrigation schedule (7 min/zone).",
      type: 'success'
    };
  };

  const aiTip = getAITip();

  const stats = [
    { label: 'Water Usage', value: `${totalWater}L`, icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Issues', value: brokenCount, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Maintenance', value: maintenanceCount, icon: Settings, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'System Health', value: '94%', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="space-y-6">
      {/* Weather Header */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 flex items-center justify-between overflow-hidden relative">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>
        <div className="flex gap-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl">
              <Thermometer size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Temperature</p>
              <p className="text-xl font-bold">{weather.temp}°C</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl">
              <Droplet size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Humidity</p>
              <p className="text-xl font-bold">{weather.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gray-50 text-gray-400 rounded-2xl">
              <Wind size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Wind</p>
              <p className="text-xl font-bold">{weather.windSpeed} km/h</p>
            </div>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <h2 className="text-lg font-bold text-golf-dark">Rabat, Morocco</h2>
          <p className="text-sm text-gray-500">Royal Golf Dar Es Salam</p>
        </div>
      </div>

      {/* Stat Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-5 rounded-3xl shadow-sm border border-emerald-100 group hover:shadow-md transition-shadow cursor-default"
          >
            <div className={`p-2 w-fit rounded-xl ${stat.bg} mb-3 group-hover:scale-110 transition-transform`}>
              <stat.icon size={20} className={stat.color} />
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* AI Suggestion Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`p-6 rounded-3xl border ${
          aiTip.type === 'warning' ? 'bg-orange-50 border-orange-200' : 'bg-emerald-50 border-emerald-200'
        }`}
      >
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-2xl ${aiTip.type === 'warning' ? 'bg-orange-200 text-orange-700' : 'bg-green-200 text-green-700'}`}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 className={`font-bold text-lg ${aiTip.type === 'warning' ? 'text-orange-900' : 'text-emerald-900'}`}>
              AI Irrigation Assistant: {aiTip.title}
            </h3>
            <p className={`mt-1 ${aiTip.type === 'warning' ? 'text-orange-800' : 'text-emerald-800'}`}>
              {aiTip.message}
            </p>
            <button className={`mt-4 px-5 py-2 rounded-xl text-sm font-bold shadow-sm ${
              aiTip.type === 'warning' ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-emerald-600 text-white hover:bg-emerald-700'
            } transition-colors`}>
              Apply Recommendation
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
