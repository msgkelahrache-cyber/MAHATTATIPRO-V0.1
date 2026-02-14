
import React, { useState } from 'react';
import { Landmark, ArrowUpRight, ArrowDownRight, Search, X } from 'lucide-react';
import { BankAccount, Payment, AccountCustomer, Supplier, PaymentMethod, PaymentMethodConfig } from '../types';

interface BankManagerProps {
  banks: BankAccount[];
  payments: Payment[];
  customers: AccountCustomer[];
  suppliers: Supplier[];
  onAddPayment: (p: Payment) => void;
  currency: string;
  // Added paymentMethods to satisfy the props passed in App.tsx
  paymentMethods: PaymentMethodConfig[];
}

const BankManager: React.FC<BankManagerProps> = ({ 
  banks, 
  payments, 
  customers, 
  suppliers, 
  onAddPayment, 
  currency,
  paymentMethods 
}) => {
  const [showModal, setShowModal] = useState<{ type: 'RECETTE' | 'DEPENSE' } | null>(null);
  const [formData, setFormData] = useState({
    partnerName: '',
    amount: '',
    method: 'VIREMENT' as PaymentMethod,
    reference: '',
    bankAccountId: banks[0]?.id || ''
  });

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !showModal || !formData.bankAccountId) return;

    onAddPayment({
      id: `BANK-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      partnerId: 'N/A',
      partnerName: formData.partnerName,
      amount: parseFloat(formData.amount),
      method: formData.method,
      type: showModal.type,
      reference: formData.reference,
      bankAccountId: formData.bankAccountId
    });
    setShowModal(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {banks.map((bank) => (
          <div key={bank.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <div className="flex justify-between items-start mb-6">
                <div className="bg-indigo-600 p-3 rounded-2xl text-white"><Landmark className="w-6 h-6" /></div>
             </div>
             <h3 className="text-lg font-black text-slate-800 uppercase italic">{bank.name}</h3>
             <p className="text-4xl font-black text-indigo-600 italic tracking-tighter mt-2">{bank.balance.toLocaleString()} {currency}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
           <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Opérations Bancaires</h3>
           <div className="flex gap-4">
              <button onClick={() => setShowModal({ type: 'RECETTE' })} className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black uppercase text-[9px] tracking-widest shadow-xl shadow-emerald-500/20 transition-all active:scale-95">Recette Virement</button>
              <button onClick={() => setShowModal({ type: 'DEPENSE' })} className="bg-rose-600 text-white px-6 py-3 rounded-2xl font-black uppercase text-[9px] tracking-widest shadow-xl shadow-rose-500/20 transition-all active:scale-95">Paiement Virement</button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Tiers / Motif</th>
                <th className="px-8 py-5">Référence</th>
                <th className="px-8 py-5 text-right">Mouvement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {payments.filter(p => p.bankAccountId).map(p => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-all">
                  <td className="px-8 py-5 text-xs font-bold text-slate-500">{new Date(p.date).toLocaleDateString()}</td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-black text-slate-800 uppercase italic tracking-tight">{p.partnerName}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{p.method}</p>
                  </td>
                  <td className="px-8 py-5 text-xs font-mono text-slate-400">{p.reference || 'N/A'}</td>
                  <td className={`px-8 py-5 text-right font-black italic text-lg ${p.type === 'RECETTE' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {p.type === 'RECETTE' ? '+' : '-'} {p.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden p-10">
             <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-8">Opération Bancaire</h3>
             <form onSubmit={handleRecordPayment} className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Partenaire / Motif</label>
                   <input type="text" required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold" value={formData.partnerName} onChange={e => setFormData({...formData, partnerName: e.target.value})} />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Montant ({currency})</label>
                   <input type="number" required className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black text-3xl" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
                </div>
                <button type="submit" className={`w-full py-6 mt-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-xl transition-all ${showModal.type === 'RECETTE' ? 'bg-emerald-600 shadow-emerald-600/20' : 'bg-rose-600 shadow-rose-600/20'}`}>Valider</button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BankManager;
