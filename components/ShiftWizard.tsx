
import React, { useState, useMemo } from 'react';
import { 
  Fuel, ShoppingBag, Receipt, Coins, CheckCircle2, ChevronRight, ChevronLeft, 
  AlertTriangle, CreditCard, ClipboardCheck, Trash2, Plus, Droplets, Zap, FileText
} from 'lucide-react';
import { Pump, FuelStock, AccountCustomer, User, Invoice, Expense, Payment, LubricantStock, StationConfig } from '../types';
import DailyReportModal from './DailyReportModal';

interface ShiftWizardProps {
  pumps: Pump[];
  fuelStocks: FuelStock[];
  lubricants: LubricantStock[];
  customers: AccountCustomer[];
  currentUser: User;
  onComplete: (data: any) => void;
  currency: string;
  invoices: Invoice[];
  expenses: Expense[];
  payments: Payment[];
  stationConfig: StationConfig;
}

const ShiftWizard: React.FC<ShiftWizardProps> = ({ 
  pumps, fuelStocks, lubricants, customers, currentUser, onComplete, currency,
  invoices, expenses, payments, stationConfig
}) => {
  const [step, setStep] = useState(1);
  const [showFullReport, setShowFullReport] = useState(false);
  
  const [pumpsData, setPumpsData] = useState(
    pumps.map(p => ({ ...p, newIndex: p.lastIndex || 0, price: p.fuelType?.includes('Gasoil') ? 12.80 : 14.50 })) 
  );

  const [shopSales, setShopSales] = useState<{id: string, qty: number, price: number}[]>([]);
  const [washSales, setWashSales] = useState({ 
    basic: { qty: 0, price: 40, total: 0 }, 
    complete: { qty: 0, price: 80, total: 0 } 
  });

  const [creditSales, setCreditSales] = useState<{customerId: string, amount: number}[]>([]);
  const [shiftExpenses, setShiftExpenses] = useState<{desc: string, amount: number}[]>([]);
  const [tenders, setTenders] = useState({ cash: 0, tpe: 0, fleetCards: 0 });

  const fuelRevenue = useMemo(() => 
    pumpsData.reduce((acc, p) => acc + (Math.max(0, p.newIndex - (p.lastIndex || 0)) * (p.price || 0)), 0)
  , [pumpsData]);

  const shopRevenue = useMemo(() => {
    const lubs = shopSales.reduce((acc, s) => acc + (s.qty * s.price), 0);
    const wash = (washSales.basic.qty * washSales.basic.price) + (washSales.complete.qty * washSales.complete.price);
    return lubs + wash;
  }, [shopSales, washSales]);

  const totalCredits = useMemo(() => creditSales.reduce((acc, s) => acc + s.amount, 0), [creditSales]);
  const totalShiftExp = useMemo(() => shiftExpenses.reduce((acc, s) => acc + s.amount, 0), [shiftExpenses]);

  const theoreticalTotal = fuelRevenue + shopRevenue;
  const theoreticalCash = theoreticalTotal - totalCredits - totalShiftExp - tenders.tpe - tenders.fleetCards;
  const variance = tenders.cash - theoreticalCash;

  const nextStep = () => setStep(s => Math.min(7, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const steps = [
    { id: 1, label: 'INDEX' },
    { id: 2, label: 'SHOP' },
    { id: 3, label: 'CRÉDITS' },
    { id: 4, label: 'FRAIS' },
    { id: 5, label: 'CAISSE' },
    { id: 6, label: 'VALIDATION' },
    { id: 7, label: 'FIN' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        <div className="flex justify-between items-center relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
          <div className="absolute top-1/2 left-0 h-0.5 bg-indigo-600 -translate-y-1/2 z-0 transition-all duration-500" style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}></div>
          {steps.map((s) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all shadow-sm ${step >= s.id ? 'bg-indigo-600 text-white scale-110' : 'bg-white border-2 border-slate-100 text-slate-300'}`}>
                {step > s.id ? <CheckCircle2 className="w-5 h-5" /> : s.id}
              </div>
              <span className={`text-[9px] font-black uppercase tracking-widest ${step >= s.id ? 'text-indigo-600' : 'text-slate-400'}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden min-h-[550px] flex flex-col">
        {step === 1 && (
          <div className="p-10 space-y-8 flex-1 animate-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">Relèves des Index</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pumpsData.map((pump, idx) => (
                <div key={pump.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                  <div className="flex justify-between mb-4">
                    <span className="font-black uppercase text-slate-800 text-sm">{pump.id} - {pump.fuelType}</span>
                    <input type="number" step="0.01" value={pump.price} onChange={e => { const n = [...pumpsData]; n[idx].price = Number(e.target.value); setPumpsData(n); }} className="w-24 bg-white border rounded p-1 text-right text-xs font-black" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-xl border font-mono text-slate-400">{pump.lastIndex}</div>
                    <input type="number" value={pump.newIndex} onChange={e => { const n = [...pumpsData]; n[idx].newIndex = Number(e.target.value); setPumpsData(n); }} className="w-full bg-white p-3 rounded-xl border-2 border-indigo-100 font-mono font-black text-indigo-600" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-10 space-y-8 flex-1 animate-in slide-in-from-right-4 duration-300">
             <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">Ventes Boutique & Lavage</h3>
                <div className="bg-indigo-600 text-white px-6 py-2 rounded-2xl font-black text-xs">{shopRevenue.toLocaleString()} {currency}</div>
             </div>
             
             <div className="space-y-8">
                {/* LUBRICANTS TABLE */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-indigo-600 border-b pb-2">
                    <div className="flex items-center gap-2"><Droplets size={20}/><h4 className="text-xs font-black uppercase tracking-widest">Lubrifiants</h4></div>
                    <button onClick={() => setShopSales([...shopSales, {id: '', qty: 1, price: 0}])} className="bg-indigo-50 p-2 rounded-lg text-indigo-600 hover:bg-indigo-100 transition-all"><Plus size={18}/></button>
                  </div>
                  <div className="space-y-2">
                    {shopSales.map((s, i) => (
                      <div key={i} className="grid grid-cols-12 gap-3 items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <select className="col-span-5 bg-white p-3 rounded-xl text-[10px] font-bold outline-none" value={s.id} onChange={e => {
                          const lub = lubricants.find(l => l.id === e.target.value);
                          const n = [...shopSales]; n[i] = {...s, id: e.target.value, price: lub?.pricePerUnit || 0}; setShopSales(n);
                        }}>
                          <option value="">-- Sélectionner Produit --</option>
                          {lubricants.map(l => <option key={l.id} value={l.id}>{l.name} ({l.brand})</option>)}
                        </select>
                        <div className="col-span-2">
                          <input type="number" placeholder="Qté" className="w-full bg-white p-3 rounded-xl text-center font-black outline-none text-xs" value={s.qty} onChange={e => {const n = [...shopSales]; n[i].qty = Number(e.target.value); setShopSales(n);}} />
                        </div>
                        <div className="col-span-2">
                          <input type="number" placeholder="P.U" className="w-full bg-white p-3 rounded-xl text-center font-black outline-none text-xs text-indigo-600" value={s.price} onChange={e => {const n = [...shopSales]; n[i].price = Number(e.target.value); setShopSales(n);}} />
                        </div>
                        <div className="col-span-2 text-right font-black text-xs text-slate-800">{(s.qty * s.price).toLocaleString()}</div>
                        <button onClick={() => setShopSales(shopSales.filter((_, idx) => idx !== i))} className="col-span-1 flex justify-center text-rose-400"><Trash2 size={16}/></button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WASHING SECTION */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-indigo-600 border-b pb-2"><Zap size={20}/><h4 className="text-xs font-black uppercase tracking-widest">Lavage</h4></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-4">
                       <span className="font-black text-[10px] uppercase text-slate-400 tracking-widest block">Lavage Standard</span>
                       <div className="flex gap-4 items-center">
                          <div className="flex-1 space-y-1">
                             <label className="text-[9px] font-bold text-slate-400 ml-1">Qté</label>
                             <input type="number" value={washSales.basic.qty} onChange={e => setWashSales({...washSales, basic: {...washSales.basic, qty: Number(e.target.value)}})} className="w-full bg-white p-3 rounded-xl text-center font-black outline-none border" />
                          </div>
                          <div className="flex-1 space-y-1">
                             <label className="text-[9px] font-bold text-slate-400 ml-1">P.U / Montant</label>
                             <input type="number" value={washSales.basic.price} onChange={e => setWashSales({...washSales, basic: {...washSales.basic, price: Number(e.target.value)}})} className="w-full bg-white p-3 rounded-xl text-center font-black outline-none border text-indigo-600" />
                          </div>
                       </div>
                       <div className="text-right font-black text-slate-900">Total: {(washSales.basic.qty * washSales.basic.price).toLocaleString()} {currency}</div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 space-y-4">
                       <span className="font-black text-[10px] uppercase text-slate-400 tracking-widest block">Lavage Complet</span>
                       <div className="flex gap-4 items-center">
                          <div className="flex-1 space-y-1">
                             <label className="text-[9px] font-bold text-slate-400 ml-1">Qté</label>
                             <input type="number" value={washSales.complete.qty} onChange={e => setWashSales({...washSales, complete: {...washSales.complete, qty: Number(e.target.value)}})} className="w-full bg-white p-3 rounded-xl text-center font-black outline-none border" />
                          </div>
                          <div className="flex-1 space-y-1">
                             <label className="text-[9px] font-bold text-slate-400 ml-1">P.U / Montant</label>
                             <input type="number" value={washSales.complete.price} onChange={e => setWashSales({...washSales, complete: {...washSales.complete, price: Number(e.target.value)}})} className="w-full bg-white p-3 rounded-xl text-center font-black outline-none border text-indigo-600" />
                          </div>
                       </div>
                       <div className="text-right font-black text-slate-900">Total: {(washSales.complete.qty * washSales.complete.price).toLocaleString()} {currency}</div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        )}

        {/* Step 3: CRÉDITS */}
        {step === 3 && (
          <div className="p-10 space-y-8 flex-1 animate-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">Bons de Crédit Clients</h3>
            <div className="space-y-4">
              {creditSales.map((s, i) => (
                <div key={i} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border">
                   <select className="flex-1 bg-white p-3 rounded-xl font-bold text-sm outline-none" value={s.customerId} onChange={e => {const n = [...creditSales]; n[i].customerId = e.target.value; setCreditSales(n);}}>
                     <option value="">-- Sélectionner Client --</option>
                     {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                   </select>
                   <input type="number" placeholder="Montant" className="w-40 bg-white p-3 rounded-xl font-black outline-none" value={s.amount || ''} onChange={e => {const n = [...creditSales]; n[i].amount = Number(e.target.value); setCreditSales(n);}} />
                   <button onClick={() => setCreditSales(creditSales.filter((_, idx) => idx !== i))} className="p-3 text-rose-400"><Trash2/></button>
                </div>
              ))}
              <button onClick={() => setCreditSales([...creditSales, {customerId: '', amount: 0}])} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2">
                <Plus size={16}/> Ajouter un crédit
              </button>
            </div>
          </div>
        )}

        {/* Step 4: FRAIS */}
        {step === 4 && (
          <div className="p-10 space-y-8 flex-1 animate-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">Dépenses Directes Caisse</h3>
            <div className="space-y-4">
              {shiftExpenses.map((e, i) => (
                <div key={i} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border">
                   <input type="text" placeholder="Motif de la dépense" className="flex-1 bg-white p-3 rounded-xl font-bold text-sm outline-none" value={e.desc} onChange={v => {const n = [...shiftExpenses]; n[i].desc = v.target.value; setShiftExpenses(n);}} />
                   <input type="number" placeholder="Montant" className="w-40 bg-white p-3 rounded-xl font-black outline-none text-rose-500" value={e.amount || ''} onChange={v => {const n = [...shiftExpenses]; n[i].amount = Number(v.target.value); setShiftExpenses(n);}} />
                   <button onClick={() => setShiftExpenses(shiftExpenses.filter((_, idx) => idx !== i))} className="p-3 text-rose-400"><Trash2/></button>
                </div>
              ))}
              <button onClick={() => setShiftExpenses([...shiftExpenses, {desc: '', amount: 0}])} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2">
                <Receipt size={16}/> Ajouter une charge
              </button>
            </div>
          </div>
        )}

        {/* Step 5: CAISSE */}
        {step === 5 && (
          <div className="p-10 space-y-8 flex-1 animate-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-900">Recettes Réelles Comptées</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 space-y-4">
                  <div className="flex items-center gap-3 text-emerald-600 font-black uppercase text-xs tracking-widest"><Coins size={24}/> Espèces</div>
                  <input type="number" className="w-full bg-white p-5 rounded-2xl outline-none font-black text-4xl text-emerald-700" value={tenders.cash || ''} onChange={e => setTenders({...tenders, cash: Number(e.target.value)})} placeholder="0.00" />
               </div>
               <div className="p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 space-y-4">
                  <div className="flex items-center gap-3 text-indigo-600 font-black uppercase text-xs tracking-widest"><CreditCard size={24}/> TPE / Cartes</div>
                  <input type="number" className="w-full bg-white p-5 rounded-2xl outline-none font-black text-4xl text-indigo-700" value={tenders.tpe || ''} onChange={e => setTenders({...tenders, tpe: Number(e.target.value)})} placeholder="0.00" />
               </div>
               <div className="p-8 bg-amber-50 rounded-[2.5rem] border border-amber-100 space-y-4">
                  <div className="flex items-center gap-3 text-amber-600 font-black uppercase text-xs tracking-widest"><ShoppingBag size={24}/> Bons / Flotte</div>
                  <input type="number" className="w-full bg-white p-5 rounded-2xl outline-none font-black text-4xl text-amber-700" value={tenders.fleetCards || ''} onChange={e => setTenders({...tenders, fleetCards: Number(e.target.value)})} placeholder="0.00" />
               </div>
            </div>
          </div>
        )}

        {/* Step 6: VALIDATION */}
        {step === 6 && (
          <div className="p-10 space-y-8 flex-1 animate-in slide-in-from-right-4 duration-500 text-center">
            <h3 className="text-3xl font-black uppercase italic tracking-tighter text-slate-900">Analyse des Écarts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
               <div className="bg-slate-900 rounded-[3rem] p-10 text-white space-y-6 text-left">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 border-b border-white/5 pb-4">Réconciliation</h4>
                  <div className="space-y-4">
                     <div className="flex justify-between text-xs font-bold text-slate-400"><span>Ventes Totales</span><span>{theoreticalTotal.toLocaleString()} {currency}</span></div>
                     <div className="flex justify-between text-xs font-bold text-rose-400"><span>Crédits + Frais</span><span>-{(totalCredits + totalShiftExp).toLocaleString()} {currency}</span></div>
                     <div className="flex justify-between text-xs font-bold text-indigo-400"><span>TPE + Bons</span><span>-{(tenders.tpe + tenders.fleetCards).toLocaleString()} {currency}</span></div>
                     <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                        <span className="text-xs font-black uppercase">Théorique Cash</span>
                        <span className="text-2xl font-black font-mono text-indigo-400">{theoreticalCash.toLocaleString()}</span>
                     </div>
                  </div>
               </div>

               <div className={`rounded-[3rem] p-10 border-4 flex flex-col justify-center items-center ${Math.abs(variance) < 1 ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50'}`}>
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Écart constaté</p>
                  <h4 className={`text-6xl font-black italic tracking-tighter ${variance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {variance.toLocaleString()}
                  </h4>
               </div>
            </div>
          </div>
        )}

        {/* Step 7: FIN */}
        {step === 7 && (
          <div className="p-20 flex-1 flex flex-col items-center justify-center text-center space-y-10 animate-in zoom-in-95 duration-500">
              <div className="bg-emerald-100 p-10 rounded-full text-emerald-600 shadow-xl shadow-emerald-500/10"><CheckCircle2 className="w-24 h-24" /></div>
              <h3 className="text-4xl font-black uppercase italic tracking-tighter text-slate-900">Session Clôturée</h3>
              <div className="flex gap-4">
                <button onClick={() => setShowFullReport(true)} className="bg-white border-2 border-slate-100 text-slate-900 px-10 py-5 rounded-3xl font-black uppercase tracking-widest shadow-xl flex items-center gap-4">
                   <FileText className="w-6 h-6 text-indigo-600" /> Imprimer Rapport
                </button>
                <button onClick={onComplete} className="bg-indigo-600 text-white px-10 py-5 rounded-3xl font-black uppercase tracking-widest shadow-xl">Dashboard</button>
              </div>
          </div>
        )}

        <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-between items-center shrink-0">
          <button onClick={prevStep} disabled={step === 1 || step === 7} className="px-8 py-4 bg-white text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest border border-slate-200 disabled:opacity-30">Retour</button>
          {step < 7 && (
            <button onClick={nextStep} className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">Suivant</button>
          )}
        </div>
      </div>

      {showFullReport && (
        <DailyReportModal 
          onClose={() => setShowFullReport(false)} 
          invoices={invoices} 
          expenses={expenses} 
          payments={payments} 
          config={stationConfig} 
          date={new Date().toISOString()} 
        />
      )}
    </div>
  );
};

export default ShiftWizard;
