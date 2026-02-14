
import React, { useState } from 'react';
import { FuelType, Transaction } from '../types';
import { Search, Plus, Filter, Download, MoreVertical, CheckCircle2, AlertCircle, FileText, X } from 'lucide-react';

const mockTransactions: Transaction[] = [
  // Fixed: changed pumpId to pump and added missing required fields (total, status)
  { id: 'TRX-1001', date: '2024-05-20 10:45', pump: 'P1', fuelType: FuelType.GASOIL_50, liters: 45, pricePerLiter: 12.80, totalAmount: 576.00, vatAmount: 57.60, paymentMethod: 'Card', isCompliant: true, customerICE: '001564789230054', total: 576.00, status: 'Completed' },
  { id: 'TRX-1002', date: '2024-05-20 11:12', pump: 'P3', fuelType: FuelType.SANS_PLOMB, liters: 20, pricePerLiter: 14.50, totalAmount: 290.00, vatAmount: 29.00, paymentMethod: 'Cash', isCompliant: true, total: 290.00, status: 'Completed' },
  { id: 'TRX-1003', date: '2024-05-20 11:30', pump: 'P2', fuelType: FuelType.EXCELLIUM, liters: 60, pricePerLiter: 15.20, totalAmount: 912.00, vatAmount: 91.20, paymentMethod: 'Cheque', isCompliant: true, customerICE: '002341876540012', total: 912.00, status: 'Completed' },
];

const SalesManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSale, setNewSale] = useState({
    fuelType: FuelType.GASOIL_50,
    liters: '',
    pricePerLiter: '12.80',
    customerICE: '',
    paymentMethod: 'Cash'
  });

  const totalAmount = Number(newSale.liters) * Number(newSale.pricePerLiter);
  const vatAmount = totalAmount * 0.10; // Hypothèse TVA 10% sur carburants au Maroc

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Ventes & Facturation</h2>
          <p className="text-slate-500 font-medium">Gestion certifiée des encaissements</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-indigo-200 active:scale-95"
        >
          <Plus size={20} strokeWidth={3} /> Nouvelle Vente
        </button>
      </header>

      {/* Modal Nouvelle Vente */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="px-8 py-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">Enregistrer une Vente</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Produit</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-medium"
                    value={newSale.fuelType}
                    onChange={(e) => setNewSale({...newSale, fuelType: e.target.value as FuelType})}
                  >
                    {Object.values(FuelType).map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Prix/L (MAD)</label>
                  <input 
                    type="number" step="0.01"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={newSale.pricePerLiter}
                    onChange={(e) => setNewSale({...newSale, pricePerLiter: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Quantité (Liters)</label>
                <input 
                  type="number" 
                  placeholder="0.00"
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-2xl font-bold outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={newSale.liters}
                  onChange={(e) => setNewSale({...newSale, liters: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase flex justify-between">
                  ICE Client <span className="text-[10px] text-indigo-500 font-normal italic">Obligatoire pour les entreprises</span>
                </label>
                <input 
                  type="text" 
                  placeholder="00XXXXXXXXXXXXX"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={newSale.customerICE}
                  onChange={(e) => setNewSale({...newSale, customerICE: e.target.value})}
                />
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-slate-500 font-medium">Total TTC</span>
                  <span className="text-2xl font-black text-indigo-600">{totalAmount.toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>Dont TVA (10%)</span>
                  <span>{vatAmount.toFixed(2)} MAD</span>
                </div>
              </div>

              <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-all active:scale-95">
                Valider et Imprimer Facture
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher par TRX, ICE client ou pompe..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 text-slate-600 font-bold text-sm">
            <Filter size={18} /> Filtres
          </button>
          <button className="flex items-center gap-2 px-5 py-3 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-colors font-bold text-sm">
            <Download size={18} /> Exporter
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80 text-slate-400 text-[11px] uppercase tracking-[0.15em] font-black">
                <th className="px-8 py-5">Référence & Heure</th>
                <th className="px-6 py-5">Type de Carburant</th>
                <th className="px-6 py-5 text-right">Volume</th>
                <th className="px-6 py-5 text-right">Total (TTC)</th>
                <th className="px-6 py-5">ICE Client</th>
                <th className="px-6 py-5">Statut</th>
                <th className="px-8 py-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockTransactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="font-bold text-slate-800 tracking-tight">{trx.id}</div>
                    <div className="text-[10px] text-slate-400 font-medium">{trx.date}</div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider
                      ${trx.fuelType === FuelType.GASOIL_50 ? 'bg-amber-100 text-amber-700' : 
                        trx.fuelType === FuelType.SANS_PLOMB ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}
                    `}>
                      {trx.fuelType}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right font-bold text-slate-700">{trx.liters.toFixed(2)} L</td>
                  <td className="px-6 py-5 text-right">
                    <div className="font-black text-slate-800">{trx.totalAmount.toFixed(2)} MAD</div>
                    <div className="text-[9px] text-slate-400 font-bold">TVA: {trx.vatAmount.toFixed(2)}</div>
                  </td>
                  <td className="px-6 py-5">
                    {trx.customerICE ? (
                      <span className="text-xs font-mono bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 text-slate-600">
                        {trx.customerICE}
                      </span>
                    ) : (
                      <span className="text-slate-300 italic text-xs">Particulier</span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5 text-green-600 text-xs font-bold">
                      <CheckCircle2 size={14} strokeWidth={3} /> CONFORME
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                        <FileText size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 rounded-xl transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Article 145 Reminder */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-6 flex gap-5 items-center">
        <div className="bg-amber-100 p-3 rounded-2xl text-amber-600">
          <AlertCircle size={24} />
        </div>
        <div>
          <h5 className="font-black text-amber-800 uppercase text-xs tracking-wider mb-1">Rappel Réglementaire : Article 145 du CGI</h5>
          <p className="text-amber-700 text-sm leading-relaxed">
            Pour être déductible, toute facture de plus de 10 000 MAD doit obligatoirement être réglée par chèque barré non endossable, effet de commerce ou virement bancaire.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SalesManagement;
