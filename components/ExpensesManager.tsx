
import React, { useState } from 'react';
import { Expense } from '../types';
import { Plus, Wallet, Trash2, Calendar, Search } from 'lucide-react';

interface ExpensesManagerProps {
  expenses: Expense[];
  onAddExpense: (expense: Expense) => void;
  currency: string;
}

const ExpensesManager: React.FC<ExpensesManagerProps> = ({ expenses, onAddExpense, currency }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    category: 'SALARES',
    amount: '',
    description: '',
    paymentMethod: 'ESPECES' as any
  });

  const categories = ['SALARES', 'ELECTRICITE', 'EAU', 'MAINTENANCE', 'FOURNITURES', 'AUTRE'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;

    onAddExpense({
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      category: formData.category,
      amount: parseFloat(formData.amount),
      description: formData.description,
      paymentMethod: formData.paymentMethod,
      recordedBy: 'Admin'
    });
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">Gestion des Dépenses</h2>
        <button onClick={() => setShowModal(true)} className="bg-indigo-600 text-white px-8 py-4 rounded-[1.5rem] font-black uppercase text-xs tracking-widest shadow-xl shadow-indigo-500/20 transition-all active:scale-95">Saisir Dépense</button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
              <th className="px-8 py-5">Date</th>
              <th className="px-8 py-5">Catégorie</th>
              <th className="px-8 py-5">Description</th>
              <th className="px-8 py-5 text-right">Montant</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {expenses.map(ex => (
              <tr key={ex.id} className="hover:bg-slate-50/80 transition-all">
                <td className="px-8 py-5 text-xs font-bold text-slate-500">{new Date(ex.date).toLocaleDateString()}</td>
                <td className="px-8 py-5 font-black text-[10px] uppercase text-indigo-600">{ex.category}</td>
                <td className="px-8 py-5 font-bold text-slate-800">{ex.description}</td>
                <td className="px-8 py-5 text-right font-black text-rose-500 italic">{ex.amount.toLocaleString()} {currency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden p-10">
            <h3 className="text-xl font-black uppercase italic tracking-tighter mb-8">Nouvelle Dépense</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Catégorie</label>
                <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Montant ({currency})</label>
                <input type="number" step="0.01" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-xl text-rose-500" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Motif</label>
                <textarea className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <button type="submit" className="w-full py-5 bg-rose-500 text-white rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-rose-500/30">Enregistrer</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpensesManager;
