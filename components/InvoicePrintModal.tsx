
import React, { useEffect } from 'react';
import { X, Printer, Fuel, MapPin, Hash, QrCode, CheckCircle2, ShieldCheck, Info, FileCheck, Building2 } from 'lucide-react';
import { Invoice, StationConfig, DocumentCategory, PaymentMethodConfig } from '../types';

interface InvoicePrintModalProps {
  invoice: Invoice;
  config: StationConfig;
  onClose: () => void;
  paymentMethods: PaymentMethodConfig[];
}

const InvoicePrintModal: React.FC<InvoicePrintModalProps> = ({ invoice, config, onClose, paymentMethods }) => {
  const getCategoryLabel = (cat: DocumentCategory) => {
    switch(cat) {
      case 'DEVIS': return 'DEVIS COMMERCIAL';
      case 'BL': return 'BON DE LIVRAISON';
      case 'BR': return 'BON DE RÉCEPTION';
      case 'INVOICE': return 'FACTURE CERTIFIÉE';
      default: return 'DOCUMENT';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const vatBreakdown = invoice.items.reduce((acc: any, item) => {
    const rate = item.vatRate;
    const ttc = item.total;
    const ht = ttc / (1 + (rate / 100));
    const vat = ttc - ht;
    
    if (!acc[rate]) acc[rate] = { ht: 0, vat: 0, ttc: 0 };
    acc[rate].ht += ht;
    acc[rate].vat += vat;
    acc[rate].ttc += ttc;
    return acc;
  }, {} as Record<number, { ht: number, vat: number, ttc: number }>);

  const paymentLabel = paymentMethods.find(pm => pm.id === invoice.paymentMethod)?.label || invoice.paymentMethod;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-0 md:p-6 bg-slate-900/95 backdrop-blur-xl animate-in fade-in duration-300 no-print-bg">
      <div className="bg-white w-full max-w-[1200px] h-full md:h-[95vh] md:rounded-[3rem] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 print-wrapper">
        
        {/* Control Panel - Hidden during print */}
        <aside className="w-full md:w-80 bg-slate-900 text-white flex flex-col shrink-0 no-print border-r border-white/5">
           <div className="p-8 border-b border-white/10 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 leading-none">Mahattati Pro</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">Audit Fiscal Maroc</p>
              </div>
              <button onClick={onClose} className="p-3 bg-white/5 hover:bg-rose-500 rounded-2xl transition-all"><X size={20}/></button>
           </div>
           <div className="flex-1 p-8 space-y-8 overflow-y-auto no-scrollbar">
              <div className="bg-white/5 p-6 rounded-[2rem] border border-white/10 space-y-4">
                <div className="flex items-center gap-3 text-emerald-400">
                  <ShieldCheck size={20}/>
                  <span className="text-[10px] font-black uppercase tracking-widest">Conformité DGI</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Ce document intègre toutes les mentions obligatoires du CGI 2026 au nom de l'entité légale.
                </p>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={handlePrint} 
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-6 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl shadow-indigo-600/30 flex items-center justify-center gap-3 transition-all active:scale-95 group"
                >
                  <Printer size={20} className="group-hover:rotate-12 transition-transform" /> 
                  IMPRIMER / PDF
                </button>
              </div>

              <div className="pt-6 border-t border-white/5">
                <h4 className="text-[9px] font-black uppercase text-slate-500 tracking-widest mb-4">Informations Document</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold"><span className="text-slate-500">Référence:</span> <span className="text-slate-200">{invoice.id}</span></div>
                  <div className="flex justify-between text-[10px] font-bold"><span className="text-slate-500">Règlement:</span> <span className="text-emerald-400">{paymentLabel}</span></div>
                </div>
              </div>
           </div>
        </aside>

        {/* Paper Preview Area */}
        <main className="flex-1 overflow-y-auto bg-slate-200 p-0 md:p-12 flex justify-center print-main no-scrollbar">
           <div className="print-container bg-white w-full max-w-[21cm] min-h-[29.7cm] shadow-2xl p-10 md:p-16 flex flex-col text-slate-800 relative">
              
              {/* Filigrane discret */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.015] flex items-center justify-center overflow-hidden select-none">
                <Fuel size={500} className="-rotate-12" />
              </div>

              {/* Header section - Legal Business Name First */}
              <div className="flex justify-between items-start border-b-4 border-slate-900 pb-10 mb-10 relative z-10">
                 <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <div className="bg-slate-900 text-white p-4 rounded-[1.25rem] shadow-xl"><Building2 size={36}/></div>
                       <div>
                          <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none text-slate-900">{config.businessName}</h1>
                          <p className="text-[10px] font-black text-indigo-600 tracking-[0.2em] mt-1 uppercase">Entité de Facturation Légale</p>
                          <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">Site : {config.stationName}</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-1">
                       <p className="flex items-center gap-2 text-[10px] font-bold text-slate-600"><MapPin size={12} className="text-indigo-600" /> {config.address}, {config.city}</p>
                       <p className="flex items-center gap-2 text-[10px] font-bold text-slate-600"><Hash size={12} className="text-indigo-600" /> ICE: <span className="font-black text-slate-900">{config.ice}</span></p>
                       <p className="flex items-center gap-2 text-[10px] font-bold text-slate-600"><Hash size={12} className="text-indigo-600" /> IF: {config.if_number} | RC: {config.rc}</p>
                       <p className="flex items-center gap-2 text-[10px] font-bold text-slate-600"><Hash size={12} className="text-indigo-600" /> TP: {config.tp} | CNSS: {config.cnss}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="bg-slate-50 px-8 py-6 rounded-[2rem] border-2 border-slate-100 inline-block text-right">
                       <p className="text-[11px] font-black uppercase text-indigo-600 mb-1 tracking-widest">{getCategoryLabel(invoice.category)}</p>
                       <p className="text-3xl font-black uppercase italic tracking-tighter text-slate-900">{invoice.id}</p>
                       <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase italic">Date : {new Date(invoice.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                    </div>
                 </div>
              </div>

              {/* Tiers / Client info */}
              <div className="mb-14 flex justify-end relative z-10">
                <div className="w-full md:w-1/2 p-10 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] rotate-12"><MapPin size={100} /></div>
                  <p className="text-[10px] font-black uppercase text-indigo-600 mb-3 tracking-widest border-b border-indigo-100 pb-2 inline-block">Client / Destinataire</p>
                  <p className="text-2xl font-black uppercase italic text-slate-900 mb-1">{invoice.partner}</p>
                  {invoice.partnerIce && (
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">ICE :</span>
                      <span className="text-xs font-mono font-black text-slate-700">{invoice.partnerIce}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Items Table */}
              <div className="flex-1 relative z-10">
                 <table className="w-full border-collapse mb-10">
                    <thead>
                       <tr className="bg-slate-900 text-[10px] font-black uppercase text-white tracking-widest">
                          <th className="py-5 px-6 text-left rounded-tl-2xl">Désignation</th>
                          <th className="py-5 px-6 text-center">Qté</th>
                          <th className="py-5 px-6 text-right">P.U HT</th>
                          <th className="py-5 px-6 text-right">TVA</th>
                          <th className="py-5 px-6 text-right rounded-tr-2xl">Total TTC (MAD)</th>
                       </tr>
                    </thead>
                    <tbody className="text-[11px] font-bold divide-y divide-slate-100">
                       {invoice.items.map((item, idx) => {
                         const ttc = item.total;
                         const ht = ttc / (1 + (item.vatRate / 100));
                         return (
                           <tr key={idx} className="hover:bg-slate-50 transition-colors">
                              <td className="py-5 px-6 text-slate-900 font-black uppercase italic">{item.productName}</td>
                              <td className="py-5 px-6 text-center font-mono">{item.quantity}</td>
                              <td className="py-5 px-6 text-right font-mono">{ht.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                              <td className="py-5 px-6 text-right font-mono text-indigo-600">{item.vatRate}%</td>
                              <td className="py-5 px-6 text-right font-black text-slate-900 font-mono text-xs">{ttc.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                           </tr>
                         );
                       })}
                    </tbody>
                 </table>

                 {/* Calculations and Breakdown */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start avoid-break-inside">
                    {/* TVA Breakdown */}
                    <div className="space-y-4">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Ventilation de la TVA</h4>
                       <table className="w-full text-[10px] font-bold border border-slate-100 rounded-2xl overflow-hidden">
                          <thead className="bg-slate-50">
                            <tr className="text-slate-500">
                               <th className="py-3 px-4 text-left">Taux</th>
                               <th className="py-3 px-4 text-right">Base HT</th>
                               <th className="py-3 px-4 text-right">TVA</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                             {(Object.entries(vatBreakdown) as [string, any][]).map(([rate, vals]) => (
                               <tr key={rate}>
                                 <td className="py-3 px-4 text-indigo-600 font-black">{rate}%</td>
                                 <td className="py-3 px-4 text-right font-mono">{vals.ht.toLocaleString(undefined, {maximumFractionDigits: 2})}</td>
                                 <td className="py-3 px-4 text-right font-mono">{vals.vat.toLocaleString(undefined, {maximumFractionDigits: 2})}</td>
                               </tr>
                             ))}
                          </tbody>
                       </table>
                       <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3">
                          <CheckCircle2 size={16} className="text-emerald-600" />
                          <p className="text-[9px] font-black uppercase text-emerald-700 leading-none">Conforme Article 145 du Code Général des Impôts</p>
                       </div>
                    </div>

                    {/* Final Totals */}
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-[0.05]"><Fuel size={120} /></div>
                       <div className="space-y-4 relative z-10">
                          <div className="flex justify-between items-center text-[11px] font-black uppercase text-slate-500 tracking-widest">
                             <span>Montant Total HT</span>
                             <span className="font-mono">{invoice.totalHT.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                          </div>
                          <div className="flex justify-between items-center text-[11px] font-black uppercase text-slate-500 tracking-widest">
                             <span>Montant Total TVA</span>
                             <span className="font-mono">{invoice.totalVAT.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                          </div>
                          <div className="pt-8 border-t border-white/10 flex flex-col items-end">
                             <p className="text-[11px] font-black uppercase text-indigo-400 tracking-[0.4em] mb-2">NET À PAYER</p>
                             <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-black italic tracking-tighter text-white font-mono">{invoice.totalTTC.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                                <span className="text-xl font-bold text-indigo-400">MAD</span>
                             </div>
                             <p className="text-[8px] font-bold text-slate-500 mt-6 uppercase italic text-right">Somme : {invoice.totalTTC.toLocaleString()} Dirhams</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Digital Footer & Signatures */}
              <div className="mt-16 pt-12 border-t-2 border-slate-100 flex justify-between items-end relative z-10 avoid-break-inside">
                 <div className="space-y-6">
                    <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl border border-slate-100">
                       <FileCheck className="text-indigo-600" size={32}/>
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-900 leading-none mb-1">Certifié PetrolHub Pro</p>
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Audit ID : {invoice.id}</p>
                       </div>
                    </div>
                    <div className="w-80 h-32 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center bg-slate-50">
                       <span className="text-[9px] font-black uppercase text-slate-300 tracking-[0.3em]">Cachet et Signature SARL</span>
                    </div>
                 </div>
                 
                 <div className="flex flex-col items-end gap-4">
                    <div className="p-4 bg-white border-2 border-slate-100 rounded-3xl shadow-sm">
                       <QrCode size={100} className="text-slate-900" />
                    </div>
                    <div className="text-right">
                       <p className="text-[9px] font-black font-mono text-slate-900 uppercase">Solution de Gestion Maroc 2026</p>
                    </div>
                 </div>
              </div>

              <div className="mt-10 text-center">
                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.2em]">Document fiscalement valable émis par {config.businessName} - Mahattati Pro</p>
              </div>
           </div>
        </main>
      </div>

      <style>{`
        @media print {
          body {
            visibility: hidden;
            background: white;
            overflow: visible !important;
          }
          .print-wrapper, .print-wrapper * {
            visibility: visible;
          }
          aside, .no-print {
            display: none !important;
          }
          .print-wrapper {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            z-index: 9999;
          }
          .print-main {
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            background: white !important;
          }
          .print-container {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 10mm 15mm !important;
            border: none !important;
            box-shadow: none !important;
          }
          .no-print-bg {
             position: static !important;
             display: block !important;
             background: none !important;
             padding: 0 !important;
          }
          .avoid-break-inside {
            break-inside: avoid;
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

export default InvoicePrintModal;
