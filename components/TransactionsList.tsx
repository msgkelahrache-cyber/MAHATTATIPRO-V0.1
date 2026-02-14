
import React, { useState } from 'react';
import { Transaction, FuelType } from '../types';
import { Search, Filter, Download, MoreVertical, Plus } from 'lucide-react';

const mockTransactions: Transaction[] = [
  { id: 'TX-8921', date: '2024-05-20 14:22', pump: 'P1', fuelType: FuelType.GASOIL_50, liters: 42.5, total: 544.00, paymentMethod: 'Card', status: 'Completed', totalAmount: 544.00, pricePerLiter: 12.80, vatAmount: 54.40 },
  { id: 'TX-8922', date: '2024-05-20 14:15', pump: 'P3', fuelType: FuelType.SANS_PLOMB, liters: 15.0, total: 217.50, paymentMethod: 'Cash', status: 'Completed', totalAmount: 217.50, pricePerLiter: 14.50, vatAmount: 21.75 },
  { id: 'TX-8923', date: '2024-05-20 13:50', pump: 'P2', fuelType: FuelType.GASOIL_50, liters: 60.0, total: 768.00, paymentMethod: 'Cash', status: 'Pending', totalAmount: 768.00, pricePerLiter: 12.80, vatAmount: 76.80 },
  { id: 'TX-8924', date: '2024-05-20 13:42', pump: 'P4', fuelType: FuelType.EXCELLIUM, liters: 25.0, total: 380.00, paymentMethod: 'Card', status: 'Completed', totalAmount: 380.00, pricePerLiter: 15.20, vatAmount: 38.00 },
  { id: 'TX-8925', date: '2024-05-20 13:10', pump: 'P1', fuelType: FuelType.GASOIL, liters: 100.0, total: 1200.00, paymentMethod: 'Cheque', status: 'Completed', totalAmount: 1200.00, pricePerLiter: 12.00, vatAmount: 120.00 },
];

const TransactionsList: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Transactions</h1>
          <p className="text-slate-500 text-sm">Monitor all your pump sales in real-time.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-200 active:scale-95">
          <Plus size={20} /> New Transaction
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search transaction ID, pump or fuel..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-medium">
            <Filter size={18} /> Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 text-slate-600 font-medium">
            <Download size={18} /> Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Transaction ID</th>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Pump</th>
              <th className="px-6 py-4">Fuel</th>
              <th className="px-6 py-4">Volume</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-700">{tx.id}</td>
                <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                <td className="px-6 py-4 font-medium text-slate-600">{tx.pump}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                    tx.fuelType === FuelType.SANS_PLOMB ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
                  }`}>
                    {tx.fuelType}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-700">{tx.liters} L</td>
                <td className="px-6 py-4 font-bold text-slate-800">{tx.total.toFixed(2)} MAD</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsList;
