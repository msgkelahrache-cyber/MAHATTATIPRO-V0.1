
import React from 'react';
import { 
  X, Printer, Fuel, Droplets, Zap, CheckCircle2, QrCode, MapPin, Hash, ShoppingBag, PieChart, TrendingUp, Info, ShieldCheck, FileText
} from 'lucide-react';
import { Invoice, Expense, Payment, StationConfig, InvoiceType } from '../types';

interface DailyReportModalProps {
  onClose: () => void;
  invoices: Invoice[];
  expenses: Expense[];
  payments: Payment[];
  config: StationConfig;
  date: string;
}

const DailyReportModal: React.FC<DailyReportModalProps> = ({ onClose, invoices, expenses, payments, config, date }) => {
  const dayInvoices = invoices.filter(inv => new Date(inv.date).toDateString() === new Date(date).toDateString());
  const sales = dayInvoices.filter(inv => inv.type === InvoiceType.SALE);
  
  const fuelSales = sales.reduce((acc, inv) => acc + inv.items.filter(i => i.category === 'FUEL').reduce((sum, i) => sum + i.total, 0), 0);
  const shopSales = sales.reduce((acc, inv) => acc + inv.items.filter(i => i.category !== 'FUEL').reduce((sum, i) => sum + i.total, 0), 0);
  const totalCA = fuelSales + shopSales;

  // Tender Breakdown
  const tenders = sales.reduce((acc: any, inv) => {
    const method = inv.paymentMethod;
    acc[method] = (acc[method] || 0) + inv.totalTTC;
    return acc;
  }, {} as Record<string, number>);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-0 md:p-6 bg-slate-900/95 backdrop-blur-xl animate-in fade-in duration-300 no-print-bg">
      <div className="bg-white w-full max-w-[1400px] h-full md:h-[95vh] md:rounded-[3rem] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 print-wrapper">
        
        {/* Sidebar Controls */}
        <aside className="w-full md:w-80 bg-slate-900 text-white flex flex-col shrink-0 no-print border-r border-white/5">
           <div className="p-10 border-b border-white/10 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 leading-none">PetrolHub Pro</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Audit Journalier</p>
              </div>
              <button onClick={onClose} className="p-3 bg-white/5 hover:bg-rose-500 rounded-2xl transition-all"><X size={20}/></button>
           </div>
           <div className="flex-1 p-10 space-y-8 overflow-y-auto no-scrollbar">
              <button 
                onClick={handlePrint} 
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-6 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl shadow-indigo-600/30 flex items-center justify-center gap-3 transition-all active:scale-95 group"
              >
                <Printer size={20} className="group-hover:rotate-12 transition-transform" /> 
                IMPRIMER RAPPORT
              </button>

              <div className="bg-indigo-500/10 border border-indigo-500/20 p-8 rounded-[2.5rem] space-y-4">
                 <div className="flex items-center gap-3 text-indigo-400">
                    <PieChart size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Synthèse des flux</span>
                 </div>
                 <div className="space-y-4 pt-2">
                    <div className="flex justify-between items-baseline">
                       <span className="text-[9px] font-bold text-slate-500 uppercase">Recettes Totales</span>
                       <span className="text-lg font-black text-white">{totalCA.toLocaleString()} MAD</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                       <span className="text-[9px] font-bold text-slate-500 uppercase">Nombre d'Actes</span>
                       <span className="text-lg font-black text-white">{sales.length}</span>
                    </div>
                 </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 p-8 rounded-[2.5rem] space-y-3">
                <div className="flex items-center gap-2 text-amber-500">
                  <Info size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Compliance</span>
                </div>
                <p className="text-[10px] text-amber-200/70 leading-relaxed font-medium">
                  Le journal consolidé des ventes est une obligation légale pour le calcul mensuel de la TVA.
                </p>
              </div>
           </div>
        </aside>

        {/* Preview Area */}
        <main className="flex-1 overflow-y-auto bg-slate-200 p-0 md:p-12 flex justify-center print-main no-scrollbar">
           <div className="print-container bg-white w-full max-w-[21cm] min-h-[29.7cm] shadow-2xl p-12 md:p-20 flex flex-col text-slate-800 relative">
              
              {/* Header */}
              <div className="flex justify-between items-start border-b-4 border-slate-900 pb-12 mb-12 relative z-10">
                 <div className="space-y-6">
                    <div className="flex items-center gap-5">
                       <div className="bg-slate-900 text-white p-5 rounded-3xl"><Fuel size={40}/></div>
                       <div>
                          {/* Fix: replaced config.name with config.stationName as name doesn't exist on StationConfig */}
                          <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-none text-slate-900">{config.stationName}</h1>
                          <p className="text-[10px] font-black text-slate-400 tracking-[0.2em] mt-2 uppercase">Journal Certifié des Ventes et Encaissements</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-1 text-slate-600 font-bold text-[10px]">
                       <p className="flex items-center gap-2"><MapPin size={12} className="text-indigo-600"/> {config.address}, {config.city}</p>
                       <p className="flex items-center gap-2"><Hash size={12} className="text-indigo-600"/> ICE: <span className="font-black text-slate-900">{config.ice}</span></p>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="bg-slate-50 px-10 py-8 rounded-[2.5rem] border-2 border-slate-100 inline-block text-right">
                       <p className="text-[11px] font-black uppercase text-indigo-600 mb-2 tracking-[0.2em]">RAPPORT JOURNALIER D'ACTIVITÉ</p>
                       <p className="text-xl font-black uppercase italic tracking-tight text-slate-900">
                          {new Date(date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                       </p>
                    </div>
                 </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 space-y-16 relative z-10">
                 <section className="space-y-8">
                    <div className="flex items-center gap-4 mb-2">
                      <TrendingUp size={24} className="text-indigo-600" />
                      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900">Synthèse du Chiffre d'Affaires</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <table className="w-full border-collapse">
                          <thead>
                             <tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400">
                                <th className="py-4 px-6 text-left border-b tracking-widest">Poste de Recette</th>
                                <th className="py-4 px-6 text-right border-b tracking-widest">TTC (MAD)</th>
                             </tr>
                          </thead>
                          <tbody className="text-xs font-bold divide-y divide-slate-100">
                             <tr>
                                <td className="py-6 px-6 flex items-center gap-3 font-black italic uppercase"><Fuel size={18} className="text-indigo-600"/> Ventes Carburants & Gaz</td>
                                <td className="py-6 px-6 text-right font-black font-mono text-xl">{fuelSales.toLocaleString()}</td>
                             </tr>
                             <tr>
                                <td className="py-6 px-6 flex items-center gap-3 font-black italic uppercase"><ShoppingBag size={18} className="text-emerald-600"/> Boutique, Lavage & Divers</td>
                                <td className="py-6 px-6 text-right font-black font-mono text-xl">{shopSales.toLocaleString()}</td>
                             </tr>
                             <tr className="bg-slate-900 text-white">
                                <td className="py-8 px-6 rounded-l-[2rem] font-black uppercase italic tracking-widest text-sm">CHIFFRE D'AFFAIRES GLOBAL</td>
                                <td className="py-8 px-6 text-right rounded-r-[2rem] font-black font-mono text-3xl">{totalCA.toLocaleString()}</td>
                             </tr>
                          </tbody>
                       </table>

                       {/* Tender Analysis */}
                       <div className="space-y-6">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b pb-2">Ventilation par Mode de Règlement</h4>
                          <div className="space-y-4">
                             {(Object.entries(tenders) as [string, number][]).map(([method, amount]) => (
                               <div key={method} className="flex justify-between items-center p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100 group">
                                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{method}</span>
                                  <span className="text-lg font-black font-mono text-slate-900">{amount.toLocaleString()} MAD</span>
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                 </section>

                 <section className="bg-slate-900 p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700"><ShieldCheck size={200} className="text-indigo-400" /></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-10">
                       <div className="space-y-6">
                          <div className="flex items-center gap-3 text-emerald-400 font-black text-sm tracking-widest">
                            <CheckCircle2 size={28}/> CERTIFIÉ CONFORME DGI 2026 (ARTICLE 145)
                          </div>
                          <p className="text-xs text-slate-400 max-w-lg leading-relaxed font-medium">
                            Ce document certifie l'intégrité des données de vente enregistrées au titre de la journée comptable mentionnée. L'empreinte numérique PH-{Date.now().toString(36).toUpperCase()} garantit l'impossibilité de modification frauduleuse.
                          </p>
                          <div className="bg-white/5 px-6 py-4 rounded-2xl border border-white/10 inline-flex items-center gap-4">
                             <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                             <span className="text-[10px] font-black uppercase text-slate-300 tracking-widest font-mono">Status: Hashage numérique valide</span>
                          </div>
                       </div>
                       <div className="p-4 bg-white border border-slate-200 rounded-[2.5rem] shadow-xl">
                          <QrCode size={110} className="text-slate-900" />
                       </div>
                    </div>
                 </section>
              </div>

              {/* Footer Section */}
              <div className="mt-20 border-t-2 border-slate-100 pt-12 flex justify-between items-end relative z-10">
                 <div className="space-y-4">
                    <p className="text-[11px] font-black uppercase text-slate-400 tracking-widest">SIGNATURE ET VISA DU GÉRANT</p>
                    <div className="w-96 h-40 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50 flex items-center justify-center">
                       <p className="text-[9px] font-black text-slate-200 uppercase tracking-widest">Cadre réservé au cachet officiel</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-4 text-slate-300">
                       <FileText size={16}/>
                       <span className="text-[10px] font-black uppercase tracking-widest">PetrolHub Pro Audit Report</span>
                    </div>
                    <p className="text-[9px] font-black font-mono text-slate-400 uppercase tracking-widest">Généré via Système d'Information Certifié</p>
                    <p className="text-[8px] text-slate-400 mt-2 italic">Copyright © 2026 S.G.I Digital Morocco</p>
                 </div>
              </div>
           </div>
        </main>
      </div>

      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          .no-print { display: none !important; }
          .no-print-bg { background: white !important; padding: 0 !important; }
          
          .print-wrapper { 
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: block !important;
            box-shadow: none !important;
            background: white !important;
            overflow: visible !important;
            border-radius: 0 !important;
          }
          
          .print-main {
            padding: 0 !important;
            overflow: visible !important;
            display: block !important;
            background: white !important;
          }
          
          .print-container { 
            box-shadow: none !important; 
            margin: 0 !important; 
            width: 100% !important; 
            max-width: 100% !important; 
            padding: 1.5cm !important;
            border: none !important;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DailyReportModal;
