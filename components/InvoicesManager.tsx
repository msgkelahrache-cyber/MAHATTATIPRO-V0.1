import React, { useState, useEffect } from 'react';
import { Invoice, InvoiceType, InvoiceItem, FuelStock, LubricantStock, AccountCustomer, Supplier, StationConfig, PaymentMethod, DocumentCategory, PaymentMethodConfig } from '../types';
import { 
  Plus, Search, FileText, ShoppingBag, Truck, Trash2, X, Printer, 
  CheckCircle2, Fuel, Droplets, Zap, Eye, ClipboardList, PackagePlus, Quote, UserPlus, UserCheck, Briefcase, Save, ShieldCheck, ShoppingCart
} from 'lucide-react';
import InvoicePrintModal from './InvoicePrintModal';

interface InvoicesManagerProps {
  mode: InvoiceType;
  invoices: Invoice[];
  onAddInvoice: (invoice: Invoice) => void;
  fuelStocks: FuelStock[];
  lubricants: LubricantStock[];
  customers: AccountCustomer[];
  suppliers: Supplier[];
  setCustomers: React.Dispatch<React.SetStateAction<AccountCustomer[]>>;
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  currency: string;
  stationConfig: StationConfig;
  paymentMethods: PaymentMethodConfig[];
}

const InvoicesManager: React.FC<InvoicesManagerProps> = ({ 
  mode, invoices, onAddInvoice, fuelStocks, lubricants, customers, suppliers, setCustomers, setSuppliers, currency, stationConfig, paymentMethods
}) => {
  const isSaleMode = mode === InvoiceType.SALE;
  const themeColor = isSaleMode ? 'indigo' : 'amber';
  
  const [activeCategory, setActiveCategory] = useState<DocumentCategory>(isSaleMode ? 'INVOICE' : 'BR');
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  // Partner selection states
  const [selectedPartnerId, setSelectedPartnerId] = useState('');
  const [isAddingNewPartner, setIsAddingNewPartner] = useState(false);
  const [newPartnerName, setNewPartnerName] = useState('');
  const [newPartnerIce, setNewPartnerIce] = useState('');

  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('ESPECES');

  // Specific categories based on mode
  const salesCategories: {id: DocumentCategory, label: string, icon: any}[] = [
    { id: 'INVOICE', label: 'Factures de Vente', icon: FileText },
    { id: 'DEVIS', label: 'Devis / Pro-forma', icon: Quote },
    { id: 'BL', label: 'Bons de Livraison', icon: ClipboardList },
  ];

  const purchaseCategories: {id: DocumentCategory, label: string, icon: any}[] = [
    { id: 'INVOICE', label: 'Factures d\'Achat', icon: FileText },
    { id: 'BR', label: 'Bons de Réception', icon: PackagePlus },
  ];

  const categories = isSaleMode ? salesCategories : purchaseCategories;

  // Auto-set category when mode changes
  useEffect(() => {
    setActiveCategory(isSaleMode ? 'INVOICE' : 'BR');
    setSelectedPartnerId('');
  }, [mode, isSaleMode]);

  const filteredInvoices = invoices.filter(inv => 
    inv.type === mode && 
    inv.category === activeCategory &&
    (inv.partner.toLowerCase().includes(searchTerm.toLowerCase()) || inv.id.includes(searchTerm))
  );

  const handleAddItem = (category: 'FUEL' | 'LUBRICANT' | 'WASH' | 'OTHER' = 'FUEL') => {
    let defaultVat = stationConfig.vatRateService;
    if (category === 'FUEL') defaultVat = stationConfig.vatRateFuel;
    if (category === 'LUBRICANT') defaultVat = stationConfig.vatRateLubricant;

    setItems([...items, { 
      id: Math.random().toString(36).substr(2, 9), 
      productId: '', 
      productName: '', 
      category, 
      quantity: 1, 
      unitPrice: 0, 
      vatRate: defaultVat, 
      total: 0 
    }]);
  };

  const updateItem = (itemId: string, field: keyof InvoiceItem, value: any) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        let updatedItem = { ...item, [field]: value };
        if (field === 'productId') {
          if (updatedItem.category === 'FUEL') {
            const fuel = fuelStocks.find(f => f.id === value);
            if (fuel) { 
              updatedItem.productName = `${fuel.code} (${fuel.type})`; 
              updatedItem.vatRate = stationConfig.vatRateFuel; 
            }
          } else if (updatedItem.category === 'LUBRICANT') {
            const lub = lubricants.find(l => l.id === value);
            if (lub) { 
              updatedItem.productName = lub.name; 
              updatedItem.unitPrice = lub.pricePerUnit; 
              updatedItem.vatRate = stationConfig.vatRateLubricant; 
            }
          } else if (value === 'WASH') {
            updatedItem.productName = 'Lavage Station';
            updatedItem.vatRate = stationConfig.vatRateService;
          }
        }
        updatedItem.total = updatedItem.quantity * updatedItem.unitPrice;
        return updatedItem;
      }
      return item;
    }));
  };

  const calculateTotals = (currentItems: InvoiceItem[]) => {
    let ttc = 0, ht = 0, vat = 0;
    currentItems.forEach(item => {
      const lineTTC = item.total;
      const lineHT = lineTTC / (1 + (item.vatRate / 100));
      const lineVAT = lineTTC - lineHT;
      ttc += lineTTC; ht += lineHT; vat += lineVAT;
    });
    return { ttc, ht, vat };
  };

  const handleQuickPersistPartner = () => {
    if (!newPartnerName) return;

    const newId = `P-${Date.now()}`;
    if (isSaleMode) {
      const newCustomer: AccountCustomer = {
        id: newId,
        name: newPartnerName,
        ice: newPartnerIce,
        balance: 0,
        contact: '',
        limit: 10000
      };
      setCustomers(prev => [...prev, newCustomer]);
    } else {
      const newSupplier: Supplier = {
        id: newId,
        name: newPartnerName,
        ice: newPartnerIce,
        balance: 0,
        contact: '',
        category: 'AUTRE'
      };
      setSuppliers(prev => [...prev, newSupplier]);
    }

    // Auto-select and close form
    setSelectedPartnerId(newId);
    setIsAddingNewPartner(false);
    setNewPartnerName('');
    setNewPartnerIce('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || !selectedPartnerId) {
       alert("Veuillez sélectionner un partenaire et ajouter au moins un produit.");
       return;
    }

    let finalPartnerName = '';
    let finalPartnerIce = '';

    if (isSaleMode) {
      const p = customers.find(c => c.id === selectedPartnerId);
      finalPartnerName = p?.name || '';
      finalPartnerIce = p?.ice || '';
    } else {
      const p = suppliers.find(s => s.id === selectedPartnerId);
      finalPartnerName = p?.name || '';
      finalPartnerIce = p?.ice || '';
    }

    const { ttc, ht, vat } = calculateTotals(items);
    onAddInvoice({ 
      id: `${activeCategory}-${isSaleMode ? 'V' : 'A'}${Date.now().toString().slice(-6)}`, 
      type: mode, 
      category: activeCategory,
      date: new Date().toISOString(), 
      partner: finalPartnerName, 
      partnerIce: finalPartnerIce, 
      items, 
      totalTTC: ttc, 
      totalHT: ht, 
      totalVAT: vat, 
      paymentMethod, 
      status: paymentMethod === 'CREDIT' ? 'PENDING' : 'PAID' 
    });

    // Reset states
    setShowModal(false); 
    setItems([]); 
    setSelectedPartnerId(''); 
    setPaymentMethod('ESPECES');
  };

  const totals = calculateTotals(items);
  const activeMethods = paymentMethods.filter(pm => pm.isActive);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col xl:flex-row gap-6 items-center justify-between">
        <div className="flex flex-col gap-4 w-full md:w-auto">
          {/* Section Header with dynamic icon */}
          <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-[2rem] border border-slate-200 shadow-sm">
             <div className={`p-3 rounded-2xl bg-${themeColor}-600 text-white shadow-lg`}>
                {isSaleMode ? <ShoppingCart size={24}/> : <Truck size={24}/>}
             </div>
             <div>
                <h2 className="text-xl font-black uppercase italic tracking-tighter text-slate-900 leading-none">
                  Gestion des {isSaleMode ? 'Ventes' : 'Achats'}
                </h2>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                  {isSaleMode ? 'Facturation Clients & Devis' : 'Réception Marchandises & Factures Fournisseurs'}
                </p>
             </div>
          </div>
          
          <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full md:w-fit overflow-x-auto no-scrollbar">
            {categories.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-black uppercase text-[9px] tracking-widest transition-all whitespace-nowrap ${activeCategory === cat.id ? `bg-white text-${themeColor}-600 shadow-sm border border-slate-200` : 'text-slate-400 hover:text-slate-600'}`}
              >
                <cat.icon className="w-4 h-4" /> {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            <input type="text" placeholder="Recherche..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-500/5 font-bold" />
          </div>
          <button 
            onClick={() => setShowModal(true)} 
            className={`flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-4 rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.2em] hover:bg-slate-800 shadow-2xl shadow-slate-900/10 transition-all active:scale-95`}
          >
            <Plus className="w-6 h-6" /> Nouveau Document
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-6 border-b border-slate-100">Référence</th>
                <th className="px-8 py-6 border-b border-slate-100">Date</th>
                <th className="px-8 py-6 border-b border-slate-100">{isSaleMode ? 'Client' : 'Fournisseur'}</th>
                <th className="px-8 py-6 border-b border-slate-100">Règlement</th>
                <th className="px-8 py-6 border-b border-slate-100 text-right">Total TTC</th>
                <th className="px-8 py-6 border-b border-slate-100 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6 font-mono font-black text-slate-900">{inv.id}</td>
                  <td className="px-8 py-6 text-xs font-bold text-slate-400">{new Date(inv.date).toLocaleDateString()}</td>
                  <td className="px-8 py-6 font-black text-slate-800 uppercase italic">{inv.partner}</td>
                  <td className="px-8 py-6">
                    <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full border ${inv.paymentMethod === 'CREDIT' ? 'bg-rose-50 text-rose-600 border-rose-100' : `bg-${themeColor}-50 text-${themeColor}-600 border-${themeColor}-100`}`}>
                      {paymentMethods.find(pm => pm.id === inv.paymentMethod)?.label || inv.paymentMethod}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right font-black text-slate-900 italic">{inv.totalTTC.toLocaleString()} {currency}</td>
                  <td className="px-8 py-6 text-center">
                    <button 
                      onClick={() => setSelectedInvoice(inv)} 
                      className={`p-3 bg-slate-100 text-slate-400 rounded-2xl hover:bg-${themeColor}-600 hover:text-white transition-all group-hover:scale-110 shadow-sm hover:shadow-lg hover:shadow-${themeColor}-500/20`}
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-slate-300">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-10" />
                    <p className="font-black uppercase tracking-widest text-[10px]">Aucun document trouvé</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
            <div className={`p-8 flex justify-between items-center text-white bg-${themeColor}-600`}>
              <h3 className="text-2xl font-black uppercase italic tracking-tighter">Édition {activeCategory}</h3>
              <button onClick={() => setShowModal(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all"><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 md:p-12 space-y-10 no-scrollbar">
              
              {/* Partner Selection Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Briefcase className="text-slate-400" size={20} />
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                      {isSaleMode ? 'Destinataire (Client)' : 'Origine (Fournisseur)'}
                   </h4>
                </div>

                <div className="flex gap-4 items-end">
                   <div className="flex-1 space-y-2">
                     <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Choisir un partenaire existant</label>
                     <div className="relative">
                        <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select 
                          value={selectedPartnerId} 
                          onChange={e => setSelectedPartnerId(e.target.value)} 
                          disabled={isAddingNewPartner}
                          className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black text-slate-900 focus:ring-4 focus:ring-indigo-500/5 appearance-none disabled:opacity-50"
                          required={!isAddingNewPartner}
                        >
                          <option value="">-- Sélectionner dans la liste --</option>
                          {isSaleMode 
                            ? customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)
                            : suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)
                          }
                        </select>
                     </div>
                   </div>
                   <button 
                      type="button" 
                      onClick={() => setIsAddingNewPartner(!isAddingNewPartner)}
                      className={`h-[60px] w-[60px] flex items-center justify-center rounded-2xl transition-all shadow-lg ${
                        isAddingNewPartner 
                        ? 'bg-rose-500 text-white shadow-rose-500/20' 
                        : `bg-${themeColor}-600 text-white shadow-${themeColor}-600/20`
                      }`}
                      title={isAddingNewPartner ? "Annuler l'ajout" : `Ajouter un nouveau ${isSaleMode ? 'client' : 'fournisseur'}`}
                   >
                      {isAddingNewPartner ? <X size={24}/> : <Plus size={24}/>}
                   </button>
                </div>

                {isAddingNewPartner && (
                   <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/10 animate-in slide-in-from-top-4 duration-500 space-y-6">
                      <div className="flex items-center gap-2 mb-2">
                         <UserPlus className={`text-${themeColor}-400`} size={18}/>
                         <span className={`text-[10px] font-black text-${themeColor}-400 uppercase tracking-widest`}>Création rapide d'un tiers</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black uppercase text-slate-500 px-2 tracking-widest">Nom / Raison Sociale</label>
                          <input 
                            type="text" 
                            value={newPartnerName} 
                            onChange={e => setNewPartnerName(e.target.value)} 
                            className={`w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none font-black text-white focus:ring-4 focus:ring-${themeColor}-500/20 transition-all`} 
                            placeholder="Désignation complète" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black uppercase text-slate-500 px-2 tracking-widest">ICE (Optionnel)</label>
                          <input 
                            type="text" 
                            value={newPartnerIce} 
                            onChange={e => setNewPartnerIce(e.target.value)} 
                            className={`w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none font-black text-white font-mono focus:ring-4 focus:ring-${themeColor}-500/20 transition-all`} 
                            placeholder="00XXXXXXXXXXXXX" 
                          />
                        </div>
                      </div>
                      <button 
                        type="button" 
                        onClick={handleQuickPersistPartner}
                        disabled={!newPartnerName}
                        className={`w-full py-4 bg-${themeColor}-600 hover:bg-${themeColor}-500 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 transition-all disabled:opacity-50`}
                      >
                         <Save size={18}/> Enregistrer et utiliser
                      </button>
                   </div>
                )}
                
                {!isAddingNewPartner && selectedPartnerId && (
                   <div className={`flex items-center gap-4 px-6 py-3 bg-${themeColor}-50 rounded-xl border border-${themeColor}-100 animate-in fade-in`}>
                      <ShieldCheck className={`text-${themeColor}-600`} size={16}/>
                      <span className={`text-[10px] font-black uppercase text-${themeColor}-700 tracking-widest`}>
                         ICE: {isSaleMode 
                           ? (customers.find(c => c.id === selectedPartnerId)?.ice || 'NON RENSEIGNÉ')
                           : (suppliers.find(s => s.id === selectedPartnerId)?.ice || 'NON RENSEIGNÉ')
                         }
                      </span>
                   </div>
                )}
              </div>

              {/* Items Section */}
              <div className="space-y-6 pt-6 border-t border-slate-100">
                <div className="flex gap-4">
                  <button type="button" onClick={() => handleAddItem('FUEL')} className={`bg-${themeColor}-600 text-white px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 active:scale-95 transition-all shadow-lg shadow-${themeColor}-500/10`}>+ Carburant</button>
                  <button type="button" onClick={() => handleAddItem('LUBRICANT')} className="bg-emerald-600 text-white px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 active:scale-95 transition-all shadow-lg shadow-emerald-500/10">+ Lubrifiant</button>
                  <button type="button" onClick={() => handleAddItem('OTHER')} className="bg-slate-800 text-white px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 active:scale-95 transition-all shadow-lg shadow-slate-500/10">+ Autre Service</button>
                </div>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100">
                      <div className="md:col-span-5 space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase px-2 tracking-widest">Produit ({item.category})</label>
                        <select className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black text-slate-900 outline-none" value={item.productId} onChange={(e) => updateItem(item.id, 'productId', e.target.value)} required>
                          <option value="">-- Sélectionner --</option>
                          {item.category === 'FUEL' && fuelStocks.map(f => <option key={f.id} value={f.id}>{f.type}</option>)}
                          {item.category === 'LUBRICANT' && lubricants.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                          {item.category === 'OTHER' && <option value="WASH">Lavage Station</option>}
                        </select>
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase px-2 tracking-widest">Quantité</label>
                        <input type="number" step="0.01" value={item.quantity} onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))} className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black outline-none" required />
                      </div>
                      <div className="md:col-span-4 space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase px-2 tracking-widest">Prix Unitaire TTC</label>
                        <input type="number" step="0.01" value={item.unitPrice} onChange={(e) => updateItem(item.id, 'unitPrice', Number(e.target.value))} className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black outline-none" required />
                      </div>
                      <div className="md:col-span-1 flex justify-center pb-2">
                        <button type="button" onClick={() => setItems(items.filter(i => i.id !== item.id))} className="p-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all"><Trash2 /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
                 <div className="flex gap-10">
                    <div><p className="text-[10px] font-black uppercase text-slate-500 mb-1 tracking-widest">Total HT</p><p className="text-xl font-bold font-mono">{totals.ht.toLocaleString()} {currency}</p></div>
                    <div><p className="text-[10px] font-black uppercase text-slate-500 mb-1 tracking-widest">Total TVA</p><p className="text-xl font-bold font-mono">{totals.vat.toLocaleString()} {currency}</p></div>
                 </div>
                 <div className="text-center md:text-right">
                    <p className={`text-[10px] font-black uppercase text-${themeColor}-500 tracking-[0.3em] mb-2`}>Total TTC</p>
                    <p className={`text-5xl md:text-6xl font-black italic tracking-tighter text-${themeColor}-400 font-mono`}>{totals.ttc.toLocaleString()} {currency}</p>
                 </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Mode de Règlement</label>
                  <select 
                    value={paymentMethod} 
                    onChange={e => setPaymentMethod(e.target.value as any)}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black text-slate-900"
                  >
                    {activeMethods.map(pm => (
                      <option key={pm.id} value={pm.id}>{pm.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-[2]">
                  <button 
                    type="submit" 
                    disabled={!selectedPartnerId} 
                    className={`w-full h-full py-6 bg-${themeColor}-600 text-white rounded-3xl font-black uppercase tracking-[0.3em] text-xs shadow-2xl transition-all active:scale-95 shadow-${themeColor}-600/20 disabled:opacity-50`}
                  >
                    Valider et Editer le document
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedInvoice && (
        <InvoicePrintModal 
          invoice={selectedInvoice} 
          config={stationConfig} 
          onClose={() => setSelectedInvoice(null)} 
          paymentMethods={paymentMethods}
        />
      )}
    </div>
  );
};

export default InvoicesManager;