
import React, { useState, useRef, useEffect } from 'react';
import { User, StationConfig, FuelStock, Pump, AccountCustomer, LubricantStock, BankAccount, Supplier, PaymentMethodConfig } from '../types';
import UsersManager from './UsersManager';
import { 
  Home, Landmark, Fuel, ClipboardList, UserCheck, Truck, Droplets, Users, Save, Plus, Trash2, Edit2, Download, Upload, X, AlertCircle, Settings2, Zap, Link, ShieldCheck, Coins, ToggleLeft, ToggleRight, Building2, Store, Key, ExternalLink
} from 'lucide-react';

interface SettingsManagerProps {
  activeSubTab: string;
  setActiveSubTab: (tab: string) => void;
  currentUser: User;
  users: User[];
  onAddUser: (user: User) => void;
  onUpdateUser: (user: User) => void;
  onRemoveUser: (userId: string) => void;
  onUpdatePassword: (userId: string, newPass: string) => void;
  stationConfig: StationConfig;
  setStationConfig: React.Dispatch<React.SetStateAction<StationConfig>>;
  fuelStocks: FuelStock[];
  setFuelStocks: React.Dispatch<React.SetStateAction<FuelStock[]>>;
  pumps: Pump[];
  setPumps: React.Dispatch<React.SetStateAction<Pump[]>>;
  customers: AccountCustomer[];
  setCustomers: React.Dispatch<React.SetStateAction<AccountCustomer[]>>;
  lubricants: LubricantStock[];
  setLubricants: React.Dispatch<React.SetStateAction<LubricantStock[]>>;
  banks: BankAccount[];
  setBanks: React.Dispatch<React.SetStateAction<BankAccount[]>>;
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  paymentMethods: PaymentMethodConfig[];
  setPaymentMethods: React.Dispatch<React.SetStateAction<PaymentMethodConfig[]>>;
}

const SettingsManager: React.FC<SettingsManagerProps> = ({ 
  activeSubTab, setActiveSubTab,
  currentUser, users, onAddUser, onUpdateUser, onRemoveUser, onUpdatePassword, 
  stationConfig, setStationConfig, fuelStocks, setFuelStocks, 
  pumps, setPumps, customers, setCustomers,
  lubricants, setLubricants, banks, setBanks,
  suppliers, setSuppliers,
  paymentMethods, setPaymentMethods
}) => {
  const [editingItem, setEditingItem] = useState<{type: string, data: any} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs = [
    { id: 'general', label: 'Général', icon: Home },
    { id: 'banks', label: 'Banques', icon: Landmark },
    { id: 'payment-methods', label: 'Règlements', icon: Coins },
    { id: 'tanks', label: 'Cuves', icon: Fuel },
    { id: 'pumps', label: 'Pompes', icon: ClipboardList },
    { id: 'lubricants', label: 'Lubrifiants', icon: Droplets },
    { id: 'customers', label: 'Clients Flotte', icon: UserCheck },
    { id: 'users', label: 'Agents', icon: Users },
  ];

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const { type, data } = editingItem;
    switch (type) {
      case 'bank':
        if (data.id) setBanks(prev => prev.map(b => b.id === data.id ? data : b));
        else setBanks(prev => [...prev, { ...data, id: Math.random().toString(36).substr(2, 9) }]);
        break;
      case 'payment-method':
        if (data.id && paymentMethods.find(pm => pm.id === data.id)) {
          setPaymentMethods(prev => prev.map(pm => pm.id === data.id ? data : pm));
        } else {
          setPaymentMethods(prev => [...prev, { ...data, id: data.label.toUpperCase().replace(/\s/g, '_'), isSystem: false, isActive: true }]);
        }
        break;
      case 'tank':
        if (data.id) setFuelStocks(prev => prev.map(t => t.id === data.id ? data : t));
        else setFuelStocks(prev => [...prev, { ...data, id: Math.random().toString(36).substr(2, 9) }]);
        break;
      case 'pump':
        if (data.id && pumps.find(p => p.id === data.id)) {
          setPumps(prev => prev.map(p => p.id === data.id ? data : p));
        } else {
          setPumps(prev => [...prev, { ...data, id: data.name || `P${Date.now().toString().slice(-3)}` }]);
        }
        break;
      case 'customer':
        if (data.id) setCustomers(prev => prev.map(c => c.id === data.id ? data : c));
        else setCustomers(prev => [...prev, { ...data, id: Date.now().toString() }]);
        break;
      case 'lubricant':
        if (data.id) setLubricants(prev => prev.map(l => l.id === data.id ? data : l));
        else setLubricants(prev => [...prev, { ...data, id: Math.random().toString(36).substr(2, 9) }]);
        break;
    }
    setEditingItem(null);
  };

  const handleOpenKeySelector = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
    }
  };

  const renderSectionHeader = (title: string, onAdd?: () => void, extra?: React.ReactNode) => (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-slate-100">
      <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">{title}</h3>
      <div className="flex gap-2">
        {extra}
        {onAdd && (
          <button onClick={onAdd} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl shadow-lg hover:bg-indigo-700 transition-all font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
            <Plus size={18} /> Ajouter
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-8 relative pb-20 animate-fadeIn">
      <div className="lg:w-64 flex flex-col gap-2 shrink-0 sticky top-20 z-10 self-start">
           {tabs.map(tab => (
             <button key={tab.id} onClick={() => setActiveSubTab(tab.id)}
               className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest text-left ${
                 activeSubTab === tab.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50 bg-white border'
               }`}
             >
               <tab.icon className="w-5 h-5 shrink-0" />
               <span className="truncate">{tab.label}</span>
             </button>
           ))}
      </div>

      <div className="flex-1 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100 min-h-[600px]">
        {activeSubTab === 'general' && (
          <div className="space-y-12 animate-in fade-in duration-500">
             <div>
               {renderSectionHeader("Configuration Identité")}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest flex items-center gap-2"><Building2 size={12}/> Raison Sociale (Légal)</label>
                   <input type="text" placeholder="EX: PETROL HUB MAROC SARL" value={stationConfig.businessName} onChange={(e) => setStationConfig({...stationConfig, businessName: e.target.value})} className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black focus:ring-4 focus:ring-indigo-500/5 outline-none" />
                   <p className="text-[9px] text-slate-400 font-bold px-2 italic">Ce nom apparaîtra en haut de vos factures de vente.</p>
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest flex items-center gap-2"><Store size={12}/> Nom de la Station (Site)</label>
                   <input type="text" placeholder="EX: Station Atlas Casablanca" value={stationConfig.stationName} onChange={(e) => setStationConfig({...stationConfig, stationName: e.target.value})} className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black focus:ring-4 focus:ring-indigo-500/5 outline-none" />
                   <p className="text-[9px] text-slate-400 font-bold px-2 italic">Désignation du point de vente spécifique.</p>
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Identifiant Commun (ICE)</label>
                   <input type="text" value={stationConfig.ice} onChange={(e) => setStationConfig({...stationConfig, ice: e.target.value})} className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-mono font-black text-indigo-600 focus:ring-4 focus:ring-indigo-500/5 outline-none" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Identifiant Fiscal (IF)</label>
                   <input type="text" value={stationConfig.if_number} onChange={(e) => setStationConfig({...stationConfig, if_number: e.target.value})} className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black focus:ring-4 focus:ring-indigo-500/5 outline-none" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Registre Commerce (RC)</label>
                   <input type="text" value={stationConfig.rc} onChange={(e) => setStationConfig({...stationConfig, rc: e.target.value})} className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black focus:ring-4 focus:ring-indigo-500/5 outline-none" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Patente / TP</label>
                   <input type="text" value={stationConfig.tp} onChange={(e) => setStationConfig({...stationConfig, tp: e.target.value})} className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl font-black focus:ring-4 focus:ring-indigo-500/5 outline-none" />
                 </div>
               </div>
             </div>

             <div className="bg-indigo-900 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                  <Key size={120} className="text-white" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="space-y-4 max-w-xl">
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-500 p-2 rounded-xl text-white">
                        <ShieldCheck size={20} />
                      </div>
                      <h4 className="text-sm font-black uppercase tracking-[0.2em] text-indigo-200">Accès API & Intelligence Artificielle</h4>
                    </div>
                    <p className="text-xs text-indigo-100/70 leading-relaxed font-medium">
                      En cas de saturation du quota partagé Mahattati Pro, vous pouvez utiliser votre propre clé API Google Gemini pour garantir un service 24/7 sans interruption.
                    </p>
                    <a 
                      href="https://ai.google.dev/gemini-api/docs/billing" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-black text-indigo-400 uppercase tracking-widest hover:text-white transition-colors"
                    >
                      Documentation Facturation GCP <ExternalLink size={12} />
                    </a>
                  </div>
                  <button 
                    onClick={handleOpenKeySelector}
                    className="shrink-0 bg-white text-indigo-900 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-indigo-500/20 transition-all active:scale-95 flex items-center gap-3"
                  >
                    <Key size={18} /> Gérer ma Clé API
                  </button>
                </div>
             </div>

             <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                <div className="flex items-center gap-3 mb-8">
                  <ShieldCheck className="text-indigo-600" />
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Configuration Fiscale (TVA)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">TVA Carburants (%)</label>
                      <input type="number" value={stationConfig.vatRateFuel} onChange={(e) => setStationConfig({...stationConfig, vatRateFuel: Number(e.target.value)})} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-black text-indigo-600 outline-none" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">TVA Lubrifiants (%)</label>
                      <input type="number" value={stationConfig.vatRateLubricant} onChange={(e) => setStationConfig({...stationConfig, vatRateLubricant: Number(e.target.value)})} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-black text-indigo-600 outline-none" />
                   </div>
                </div>
             </div>
          </div>
        )}

        {activeSubTab === 'payment-methods' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             {renderSectionHeader("Modes de Règlement", () => setEditingItem({type: 'payment-method', data: {label: '', isActive: true, isSystem: false}}))}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paymentMethods.map(pm => (
                  <div key={pm.id} className={`p-8 bg-slate-50 rounded-[2.5rem] border transition-all ${pm.isActive ? 'border-slate-100 opacity-100' : 'border-slate-200 opacity-60'}`}>
                    <div className="flex justify-between items-start mb-6">
                       <div className={`p-3 rounded-2xl ${pm.isActive ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-200 text-slate-500'}`}>
                          <Coins size={24} />
                       </div>
                    </div>
                    <h4 className="font-black text-xl italic uppercase text-slate-800">{pm.label}</h4>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeSubTab === 'banks' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             {renderSectionHeader("Comptes Bancaires", () => setEditingItem({type: 'bank', data: {name: '', rib: '', balance: 0}}))}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {banks.map(bank => (
                  <div key={bank.id} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group relative">
                    <div className="flex justify-between items-start mb-4">
                       <Landmark className="text-indigo-600 w-8 h-8" />
                    </div>
                    <h4 className="font-black text-xl italic uppercase text-slate-800">{bank.name}</h4>
                    <p className="text-[10px] font-mono font-bold text-slate-400 mt-2">{bank.rib}</p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeSubTab === 'tanks' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             {renderSectionHeader("Gestion des Cuves", () => setEditingItem({type: 'tank', data: {code: '', type: 'GASOIL', capacity: 20000, currentLevel: 0, unit: 'L', vatRate: stationConfig.vatRateFuel}}))}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {fuelStocks.map(tank => (
                  <div key={tank.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                       <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest">{tank.code}</span>
                    </div>
                    <h4 className="text-xs font-black uppercase">{tank.type}</h4>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeSubTab === 'users' && (
          <UsersManager currentUser={currentUser} users={users} onAddUser={onAddUser} onUpdateUser={onUpdateUser} onUpdatePassword={onUpdatePassword} onRemoveUser={onRemoveUser} />
        )}
      </div>

      {editingItem && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
             <div className="p-8 bg-indigo-600 text-white flex justify-between items-center">
                <h3 className="text-xl font-black uppercase italic tracking-tighter">Édition {editingItem.type}</h3>
                <button onClick={() => setEditingItem(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all"><X /></button>
             </div>
             <form onSubmit={handleSaveEdit} className="p-10 space-y-6 overflow-y-auto">
                {editingItem.type === 'payment-method' && (
                   <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-slate-400">Libellé</label>
                        <input type="text" value={editingItem.data.label} onChange={e => setEditingItem({...editingItem, data: {...editingItem.data, label: e.target.value}})} className="w-full p-4 bg-slate-50 border rounded-2xl outline-none font-bold" />
                      </div>
                   </div>
                )}
                <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black uppercase tracking-[0.2em] text-xs shadow-xl active:scale-95 transition-all mt-4">
                  Valider
                </button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsManager;
