import React from 'react';
import { MaintenanceTask } from '../../types';
import { AlertCircle, Clock, CheckCircle2, User } from 'lucide-react';
import { cn } from '../../lib/utils';

interface MaintenanceListProps {
  tasks: MaintenanceTask[];
  onTaskUpdate?: (id: string, status: MaintenanceTask['status']) => void;
}

export const MaintenanceList: React.FC<MaintenanceListProps> = ({ tasks, onTaskUpdate }) => {
  const getPriorityColor = (p: MaintenanceTask['priority']) => {
    switch (p) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const getStatusIcon = (s: MaintenanceTask['status']) => {
    switch (s) {
      case 'Open': return <AlertCircle className="text-red-500" size={18} />;
      case 'In Progress': return <Clock className="text-orange-500" size={18} />;
      case 'Done': return <CheckCircle2 className="text-green-500" size={18} />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-golf-dark">Maintenance Tasks</h2>
        <button className="text-sm font-semibold text-golf-primary hover:underline">View All</button>
      </div>
      
      {tasks.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-300">
          <p className="text-gray-500">No active maintenance tasks</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-between group hover:border-emerald-300 transition-colors">
              <div className="flex gap-4 items-center">
                <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-emerald-50 transition-colors">
                  {getStatusIcon(task.status)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{task.title}</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                    <User size={12}/> {task.assignedTo || 'Unassigned'} • Sprinkler {task.sprinklerId}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider", getPriorityColor(task.priority))}>
                  {task.priority}
                </span>
                <select 
                  value={task.status}
                  onChange={(e) => onTaskUpdate?.(task.id, e.target.value as any)}
                  className="bg-gray-50 text-xs border border-gray-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-golf-primary/20"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
