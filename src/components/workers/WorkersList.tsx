import React from 'react';
import { Worker } from '../../types';
import { Phone, CheckCircle, Briefcase } from 'lucide-react';

interface WorkersListProps {
  workers: Worker[];
}

export const WorkersList: React.FC<WorkersListProps> = ({ workers }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-golf-dark">Staff Directory</h2>
      <div className="grid gap-3">
        {workers.map((worker) => (
          <div key={worker.id} className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-between">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-golf-primary font-bold text-lg border-2 border-white shadow-sm">
                {worker.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{worker.name}</h4>
                <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
                  <Briefcase size={12}/> {worker.role}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <a 
                href={`tel:${worker.phone}`}
                className="p-2 bg-emerald-50 text-golf-primary rounded-xl hover:bg-emerald-100 transition-colors border border-emerald-100"
              >
                <Phone size={20} />
              </a>
              <button className="px-4 py-2 bg-golf-primary text-white rounded-xl text-xs font-bold hover:bg-golf-dark transition-colors shadow-sm shadow-emerald-900/10">
                Assign Task
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
