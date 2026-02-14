
import React from 'react';
import { Pump } from '../types';
import { Zap, Clock, Power } from 'lucide-react';

const mockPumps: Pump[] = [
  { id: 'P1', status: 'Active', lastUsed: '2 mins ago' },
  { id: 'P2', status: 'Idle', lastUsed: '15 mins ago' },
  { id: 'P3', status: 'Active', lastUsed: 'Now' },
  { id: 'P4', status: 'Idle', lastUsed: '45 mins ago' },
  { id: 'P5', status: 'Maintenance', lastUsed: 'Yesterday' },
];

const PumpsList: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Pumps</h1>
          <p className="text-slate-500 text-sm">Control and monitor your station nozzles.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockPumps.map((pump) => (
          <div key={pump.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${
                pump.status === 'Active' ? 'bg-green-50 text-green-600' : 
                pump.status === 'Maintenance' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'
              }`}>
                <Zap size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Pump {pump.id}</h3>
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
                  <Clock size={12} /> {pump.lastUsed}
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase border ${
                pump.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 
                pump.status === 'Maintenance' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}>
                {pump.status}
              </span>
              <button className="block mt-2 ml-auto text-slate-300 hover:text-indigo-600 transition-colors">
                <Power size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PumpsList;
