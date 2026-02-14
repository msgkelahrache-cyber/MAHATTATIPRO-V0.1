import React, { useState } from 'react';
import { Payment, AccountCustomer, Supplier, PaymentMethod, BankAccount, PaymentMethodConfig } from '../types';
import { 
  ArrowUpRight, ArrowDownRight, Search, Landmark, User, Truck, Plus, 
  Filter, CheckCircle2, AlertCircle, FileText, Banknote, CreditCard, X
} from 'lucide-react';

interface SettlementsManagerProps {
  customers: AccountCustomer[];
  suppliers: Supplier[];
  banks: BankAccount[];
  payments: Payment[];
  onAddPayment: (p: Payment) => void;
  currency: string;
  paymentMethods: PaymentMethodConfig[];
}

const SettlementsManager: React.FC<SettlementsManagerProps> = ({ 
  customers, suppliers, banks, payments, onAddPayment, currency, paymentMethods
}) => {
  const [activeTab, setActiveTab] = useState<'CLIENTS' | 'FOURNISSEURS'>('CLIENTS');
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    partnerId: '',
    amount: '',
    method: 'VIREMENT' as PaymentMethod,
    reference: '',
    bankAccountId: banks[0]?.id || ''
  });

  const filteredPayments = payments.filter(p => {
    const isCorrectType = activeTab === 'CLIENTS' ? p.type === 'RECETTE' : p.type === 'DEPENSE';
    const matchesSearch = p.partnerName.toLowerCase().includes(searchTerm.toLowerCase()) || (p.reference?.toLowerCase().includes(searchTerm.toLowerCase()));
    return isCorrectType && matchesSearch;
  });

  const handleRecordSettlement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.partnerId) return;

    const partner = activeTab === 'CLIENTS' 
      ? customers.find(c => c.id === formData.partnerId)
      : suppliers.find(s => s.id === formData.partnerId);

    if (!partner) return;

    onAddPayment({
      id: `REG-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      partnerId: partner.id,
      partnerName: partner.name,
      amount: parseFloat(formData.amount),
      method: formData.method,
      type: activeTab === 'CLIENTS' ? 'RECETTE' : 'DEPENSE',
      reference: formData.reference,
      bankAccountId: formData.bankAccountId
    });

    setShowModal(false);
    setFormData({ ...formData, amount: '', reference: '' });
  };

  const activeMethods = paymentMethods.filter(pm => pm.isActive);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col xl:flex-row gap-6 items-center justify-between">
        <div className="flex bg-white p-2 rounded-[2rem] border border-slate-200 shadow-sm">
          <button onClick={() => setActiveTab('CLIENTS')} className={`flex items-center gap-3 px-8 py-3.5 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest transition-all ${activeTab === 'CLIENTS' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50'}`}>
            <User className="w-5 h-5" /> Règlements Clients
          </button>
          <button onClick={() => setActiveTab('FOURNISSEURS')} className={`flex items-center gap-3 px-8 py-3.5 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest transition-all ${activeTab === 'FOURNISSEURS' ? 'bg-amber-500 text-white shadow-xl shadow-amber-500/20' : 'text-slate-500 hover:bg-slate-50'}`}>
            <Truck className="w-5 h-5" /> Règlements Fournisseurs
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            <input type="text" placeholder="Recherche règlement..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-500/5 font-bold" />
          </div>
          <button onClick={() => setShowModal(true)} className={`flex items-center justify-center gap-3 text-white px-10 py-4 rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-2xl transition-all active:scale-95 ${activeTab === 'CLIENTS' ? 'bg-indigo-600 shadow-indigo-600/10' : 'bg-amber-600 shadow-amber-600/10'}`}>
            <Plus className="w-6 h-6" /> Encaisser / Payer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="px-8 py-6 border-b">Document / Date</th>
                  <th className="px-8 py-6 border-b">Tiers & Mode</th>
                  <th className="px-8 py-6 border-b">Référence</th>
                  <th className="px-8 py-6 border-b text-right">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredPayments.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <p className="font-mono font-black text-slate-900">{p.id}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{new Date(p.date).toLocaleDateString()}</p>
                    </td>
                    <td className="px-8 py-6">
                      <p className="font-black text-slate-800 uppercase italic leading-none">{p.partnerName}</p>
                      <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest">
                        {paymentMethods.find(pm => pm.id === p.method)?.label || p.method}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-xs font-mono text-slate-400">{p.reference || '---'}</td>
                    <td className={`px-8 py-6 text-right font-black italic text-xl ${p.type === 'RECETTE' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {p.type === 'RECETTE' ? '+' : '-'} {p.amount.toLocaleString()} {currency}
                    </td>
                  </tr>
                ))}
                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-8 py-20 text-center text-slate-300">
                      <Banknote className="w-12 h-12 mx-auto mb-4 opacity-10" />
                      <p className="font-black uppercase tracking-widest text-[10px]">Aucun règlement enregistré</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em] mb-4">Statistiques {activeTab}</h4>
              <div className="space-y-6">
                <div>
                  <p className="text-4xl font-black italic tracking-tighter">
                    {filteredPayments.reduce((acc, p) => acc + p.amount, 0).toLocaleString()} <span className="text-sm font-normal text-slate-500">{currency}</span>
                  </p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Total encaissé ce mois</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                   <div>
                     <p className="font-black text-emerald-400 font-mono">12</p>
                     <p className="text-[8px] font-bold text-slate-500 uppercase">Opérations</p>
                   </div>
                   <div>
                     <p className="font-black text-indigo-400 font-mono">100%</p>
                     <p className="text-[8px] font-bold text-slate-500 uppercase">Validité</p>
                   </div>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-all duration-700">
              <Landmark size={120} />
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100">
            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-6 flex items-center gap-2">
              <AlertCircle size={14} className="text-amber-500" /> Vigilance CGI
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Rappel : Tout règlement supérieur à <span className="font-black text-slate-900">10 000 MAD</span> doit obligatoirement être effectué par chèque barré ou virement pour être fiscalement déductible.
            </p>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
           <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
              <div className={`p-8 text-white flex justify-between items-center ${activeTab === 'CLIENTS' ? 'bg-indigo-600' : 'bg-amber-500'}`}>
                <h3 className="text-xl font-black uppercase italic tracking-tighter">Enregistrement Règlement</h3>
                <button onClick={() => setShowModal(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all"><X /></button>
              </div>
              <form onSubmit={handleRecordSettlement} className="p-10 space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2">{activeTab === 'CLIENTS' ? 'Client' : 'Fournisseur'}</label>
                   <select required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold" value={formData.partnerId} onChange={e => setFormData({...formData, partnerId: e.target.value})}>
                     <option value="">-- Sélectionner --</option>
                     {activeTab === 'CLIENTS' 
                      ? customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)
                      : suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)
                     }
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2">Montant Règlement</label>
                   <input type="number" step="0.01" required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black text-3xl" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2">Banque</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={formData.bankAccountId} onChange={e => setFormData({...formData, bankAccountId: e.target.value})}>
                      {banks.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2">Mode</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={formData.method} onChange={e => setFormData({...formData, method: e.target.value as any})}>
                      {activeMethods.map(pm => (
                        <option key={pm.id} value={pm.id}>{pm.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 px-2">Référence (N° Chèque/Virement)</label>
                   <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-mono" value={formData.reference} onChange={e => setFormData({...formData, reference: e.target.value})} />
                </div>
                <button type="submit" className={`w-full py-5 rounded-3xl text-white font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all mt-4 ${activeTab === 'CLIENTS' ? 'bg-indigo-600 shadow-indigo-600/20' : 'bg-amber-600 shadow-amber-600/20'}`}>
                  Confirmer le règlement
                </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default SettlementsManager;