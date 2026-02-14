
import React, { useEffect, useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Fuel, TrendingUp, Sparkles, FileText, Wallet, Droplets, 
  ArrowUpRight, ShieldCheck, Activity, Calendar
} from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';
import { StationConfig, FuelStock, LubricantStock, Invoice, Expense, Payment } from '../types';

interface DashboardProps {
  stationConfig: StationConfig;
  fuelStocks: FuelStock[];
  lubricants: LubricantStock[];
  customers: any[];
  suppliers: any[];
  invoices: Invoice[];
  expenses: Expense[];
  payments: Payment[];
  onAddPayment: (p: Payment) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stationConfig, fuelStocks, lubricants, invoices, expenses }) => {
  const [insights, setInsights] = useState<string[]>([]);
  const [loadingAI, setLoadingAI] = useState(true);

  useEffect(() => {
    const fetchAI = async () => {
      const data = await getBusinessInsights(fuelStocks, lubricants);
      setInsights(data);
      setLoadingAI(false);
    };
    fetchAI();
  }, [fuelStocks, lubricants]);

  const kpis = [
    { label: "Chiffre d'Affaires", val: "145,200", unit: "MAD", color: "blue", icon: TrendingUp },
    { label: "Volume Vendu", val: "12,450", unit: "L", color: "emerald", icon: Fuel },
    { label: "TVA Collectée (CGI)", val: "14,520", unit: "MAD", color: "amber", icon: ShieldCheck },
    { label: "Charges Shift", val: expenses.reduce((a,b) => a+b.amount, 0).toLocaleString(), unit: "MAD", color: "rose", icon: Wallet }
  ];

  const chartData = [
    { name: 'Lun', sales: 42000 }, { name: 'Mar', sales: 38000 },
    { name: 'Mer', sales: 51000 }, { name: 'Jeu', sales: 47000 },
    { name: 'Ven', sales: 62000 }, { name: 'Sam', sales: 58000 },
    { name: 'Dim', sales: 65000 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Panel */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">PetrolHub PRO</h2>
          {/* Fix: replaced stationConfig.name with stationConfig.stationName as name doesn't exist on StationConfig */}
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stationConfig.stationName} • Session Active</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-50 px-6 py-4 rounded-[1.5rem] border border-slate-200 flex items-center gap-3">
            <caption className="sr-only">Date actuelle</caption>
            <Calendar className="w-5 h-5 text-indigo-500" aria-hidden="true" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 group hover:shadow-xl transition-all relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-${kpi.color}-500/5 rounded-full group-hover:scale-125 transition-all duration-700`}></div>
            <div className={`bg-${kpi.color}-50 p-4 rounded-2xl text-${kpi.color}-600 inline-block mb-6`}>
              <kpi.icon className="w-7 h-7" />
            </div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{kpi.label}</p>
            <h3 className="text-2xl font-black mt-2 text-slate-900 tracking-tighter italic">{kpi.val} <span className="text-sm font-normal opacity-40">{kpi.unit}</span></h3>
          </div>
        ))}
      </div>

      {/* Charts & AI */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Performance Hebdomadaire</h3>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Flux Monétaire</p>
            </div>
            <div className="bg-indigo-50 px-4 py-2 rounded-xl text-indigo-600 font-black text-[10px] uppercase">Rapport Live</div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 800}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 800}} />
                <Tooltip contentStyle={{borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={5} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
            <Sparkles className="w-48 h-48" />
          </div>
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] italic">Business Insights IA</h3>
          </div>
          <div className="space-y-6 flex-1">
            {loadingAI ? (
              <div className="space-y-4 animate-pulse">
                {[1,2,3].map(i => <div key={i} className="h-4 bg-white/10 rounded-full"></div>)}
              </div>
            ) : (
              insights.map((insight, idx) => (
                <div key={idx} className="flex gap-4 items-start group/insight">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 shrink-0 group-hover/insight:scale-150 transition-all shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                  <p className="text-xs font-bold leading-relaxed text-slate-300 group-hover/insight:text-white transition-colors">{insight}</p>
                </div>
              ))
            )}
          </div>
          <button className="w-full py-5 mt-12 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all">Analyser les stocks</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
