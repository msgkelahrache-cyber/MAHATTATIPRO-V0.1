
import React from 'react';
import { FuelType, Tank } from '../types';
import { Database, AlertTriangle, Droplets, ArrowRight, Thermometer, Wind } from 'lucide-react';

const mockTanks: Tank[] = [
  { id: 'T-01', fuelType: FuelType.GASOIL_50, capacity: 50000, currentLevel: 12500, lastReading: 'Il y a 10 min' },
  { id: 'T-02', fuelType: FuelType.SANS_PLOMB, capacity: 30000, currentLevel: 22000, lastReading: 'Il y a 5 min' },
  { id: 'T-03', fuelType: FuelType.EXCELLIUM, capacity: 20000, currentLevel: 4500, lastReading: 'Il y a 1 heure' },
];

const InventoryManagement: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Gestion des Stocks</h2>
          <p className="text-slate-500 font-medium">Monitoring temps réel des cuves</p>
        </div>
        <button className="bg-white border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm">
          Saisie Jaugeage Manuel
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {mockTanks.map((tank) => {
          const fillPercentage = (tank.currentLevel / tank.capacity) * 100;
          const isLow = fillPercentage < 25;

          return (
            <div key={tank.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full group hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
              <div className="flex justify-between items-start mb-8">
                <div className={`p-4 rounded-2xl ${isLow ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'} transition-colors`}>
                  <Droplets size={24} strokeWidth={2.5} />
                </div>
                {isLow && (
                  <span className="flex items-center gap-1.5 bg-red-100 text-red-700 text-[10px] font-black px-3 py-1.5 rounded-full animate-pulse tracking-wider">
                    <AlertTriangle size={12} strokeWidth={3} /> STOCK CRITIQUE
                  </span>
                )}
              </div>

              <div className="flex-1">
                <h4 className="text-xl font-black text-slate-800 tracking-tight">{tank.fuelType}</h4>
                <p className="text-xs text-slate-400 font-bold mb-6 uppercase tracking-widest">Cuve {tank.id} • {tank.lastReading}</p>

                {/* Visual Tank Gauge */}
                <div className="relative h-64 bg-slate-50 rounded-[2.5rem] overflow-hidden border-2 border-slate-100 mb-8 p-1.5 shadow-inner">
                   <div 
                    className={`absolute bottom-1.5 left-1.5 right-1.5 transition-all duration-1000 ease-out flex flex-col items-center justify-center rounded-[2.1rem]
                      ${isLow ? 'bg-gradient-to-t from-red-600 to-red-400' : 'bg-gradient-to-t from-indigo-600 to-indigo-400'}`}
                    style={{ height: `calc(${fillPercentage}% - 12px)` }}
                   >
                     <div className="absolute top-4 font-black text-white/40 text-[10px] uppercase tracking-widest">Niveau</div>
                     <span className="text-white text-3xl font-black drop-shadow-md">{Math.round(fillPercentage)}%</span>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase mb-1">
                      <Thermometer size={12} /> Temp.
                    </div>
                    <div className="font-bold text-slate-700">18.4°C</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase mb-1">
                      <Wind size={12} /> Pression
                    </div>
                    <div className="font-bold text-slate-700">1.02 bar</div>
                  </div>
                </div>

                <div className="flex justify-between items-end bg-slate-50/50 p-4 rounded-2xl border border-slate-50">
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Stock Actuel</span>
                    <span className="text-2xl font-black text-slate-800 tracking-tight">{tank.currentLevel.toLocaleString()} <span className="text-xs font-medium text-slate-400">L</span></span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Total</span>
                    <span className="text-xs font-bold text-slate-500 tracking-tight">{(tank.capacity / 1000)}k Litres</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-8 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 border border-slate-100 active:scale-[0.98]">
                Rapport d'inventaire <ArrowRight size={14} strokeWidth={3} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Provider Integration Section */}
      <div className="bg-indigo-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-950/20">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
           <div className="max-w-xl">
             <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
               <Database size={12} /> Connecteur API Actif
             </div>
             <h3 className="text-3xl font-black mb-4 tracking-tight leading-tight">Automatisation de la Chaîne d'Approvisionnement</h3>
             <p className="text-indigo-200 text-base leading-relaxed opacity-80">
               Reliez votre PetrolHub Pro aux serveurs logistiques de vos fournisseurs (Afriquia, Winxo, Ola, etc.). Le système anticipe vos besoins et suggère des commandes basées sur vos prévisions de vente.
             </p>
           </div>
           <div className="flex flex-col gap-3 w-full md:w-auto">
             <button className="bg-amber-400 hover:bg-amber-300 text-amber-950 px-10 py-4 rounded-2xl font-black text-sm transition-all shadow-xl shadow-amber-400/10 active:scale-95 whitespace-nowrap">
               ACTIVER SMART-ORDERING
             </button>
             <button className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-2xl font-bold text-sm transition-all border border-white/10">
               Voir Partenaires
             </button>
           </div>
        </div>
        {/* Background Decoration */}
        <div className="absolute -right-20 -bottom-20 text-white/5 w-96 h-96 opacity-10">
          <Database size={384} />
        </div>
      </div>
    </div>
  );
};

export default InventoryManagement;
