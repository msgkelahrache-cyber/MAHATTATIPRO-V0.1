
import React from 'react';
import { Tank, FuelType } from '../types';
import { Droplets, Thermometer, AlertTriangle } from 'lucide-react';

const mockTanks: Tank[] = [
  { id: 'TK-1', fuelType: FuelType.GASOIL_50, capacity: 50000, currentLevel: 12500 },
  { id: 'TK-2', fuelType: FuelType.SANS_PLOMB, capacity: 30000, currentLevel: 22000 },
  { id: 'TK-3', fuelType: FuelType.EXCELLIUM, capacity: 20000, currentLevel: 4500 },
];

const TanksList: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tanks</h1>
          <p className="text-slate-500 text-sm">Fuel storage monitoring and alerts.</p>
        </div>
        <button className="bg-white border-2 border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-bold hover:border-indigo-200 hover:text-indigo-600 transition-all">
          Manage Capacities
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {mockTanks.map((tank) => {
          const fillPct = (tank.currentLevel / tank.capacity) * 100;
          const isLow = fillPct < 25;
          return (
            <div key={tank.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 group transition-all hover:shadow-xl hover:shadow-indigo-500/5">
              <div className="flex justify-between mb-8">
                <div className={`p-4 rounded-xl ${isLow ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  <Droplets size={24} />
                </div>
                {isLow && (
                  <span className="flex items-center gap-1 bg-red-100 text-red-700 text-[10px] font-black px-2 py-1 rounded-full animate-pulse">
                    <AlertTriangle size={12} /> LOW STOCK
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-slate-800">{tank.fuelType}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 mb-6">Tank ID: {tank.id}</p>

              <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden mb-6">
                <div 
                  className={`h-full transition-all duration-1000 ${isLow ? 'bg-red-500' : 'bg-indigo-600'}`}
                  style={{ width: `${fillPct}%` }}
                ></div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Current Level</p>
                  <p className="text-2xl font-black text-slate-800">{tank.currentLevel.toLocaleString()} <span className="text-sm font-medium">L</span></p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase text-right">Capacity</p>
                  <p className="text-sm font-bold text-slate-600">{tank.capacity / 1000}k Liters</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 pt-6 border-t border-slate-50">
                <div className="flex items-center gap-2 text-slate-500">
                  <Thermometer size={14} />
                  <span className="text-xs font-medium">18.4°C</span>
                </div>
                <div className="text-right text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer">
                  FULL HISTORY
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TanksList;
