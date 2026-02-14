
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Invoice, Expense, Payment, InvoiceType } from '../types';

interface FinancialReportsProps {
  invoices: Invoice[];
  expenses: Expense[];
  payments: Payment[];
  currency: string;
}

const FinancialReports: React.FC<FinancialReportsProps> = ({ invoices, expenses, currency }) => {
  const totalSales = invoices.filter(i => i.type === InvoiceType.SALE).reduce((acc, i) => acc + i.totalTTC, 0);
  const totalExp = expenses.reduce((acc, i) => acc + i.amount, 0);

  const pieData = [
    { name: 'Carburants', value: totalSales * 0.8, color: '#4f46e5' },
    { name: 'Lubrifiants', value: totalSales * 0.15, color: '#10b981' },
    { name: 'Lavage', value: totalSales * 0.05, color: '#6366f1' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">Analytique & Rapports</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Ventes Période</p>
            <p className="text-3xl font-black text-indigo-600 italic tracking-tighter">{totalSales.toLocaleString()} {currency}</p>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total TVA Collectée</p>
            <p className="text-3xl font-black text-amber-600 italic tracking-tighter">{(totalSales * 0.2).toLocaleString()} {currency}</p>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Charges Exploitation</p>
            <p className="text-3xl font-black text-rose-500 italic tracking-tighter">{totalExp.toLocaleString()} {currency}</p>
         </div>
         <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl text-white">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Résultat Net</p>
            <p className="text-3xl font-black text-emerald-400 italic tracking-tighter">{(totalSales - totalExp).toLocaleString()} {currency}</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm h-[400px]">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-8">Structure des Revenus</h3>
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                     {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
               </PieChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
};

export default FinancialReports;
