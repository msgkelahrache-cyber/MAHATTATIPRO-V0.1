
import React, { useState, useEffect } from 'react';
import { User, UserRole, StationConfig, FuelStock, Pump, LubricantStock, AccountCustomer, Invoice, Supplier, Expense, Payment, BankAccount, DocumentCategory, InvoiceType, PaymentMethodConfig } from './types';
import { DEFAULT_USERS, MOCK_FUEL_STOCKS, MOCK_LUBRICANTS } from './constants';

import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import InvoicesManager from './components/InvoicesManager';
import ShiftWizard from './components/ShiftWizard';
import SettingsManager from './components/SettingsManager';
import ExpensesManager from './components/ExpensesManager';
import BankManager from './components/BankManager';
import FinancialReports from './components/FinancialReports';
import LubricantsManager from './components/LubricantsManager';
import SettlementsManager from './components/SettlementsManager';
import HelpCenter from './components/HelpCenter';

import { Fuel, LogIn, Key, User as UserIcon } from 'lucide-react';

const APP_VERSION = "v 0.1";

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSettingsSubTab, setActiveSettingsSubTab] = useState('general');
  
  const [users, setUsers] = useState<User[]>(DEFAULT_USERS);
  const [stationConfig, setStationConfig] = useState<StationConfig>({ 
    businessName: 'MAHATTATI SOLUTIONS SARL', // Raison Sociale
    stationName: 'STATION ATLAS CASABLANCA', // Nom du point de vente
    address: '240 Boulevard Mohammed V', 
    city: 'Casablanca',
    currency: 'MAD',
    ice: '001234567890123',
    if_number: '12345678',
    rc: '45678 CASABLANCA',
    tp: '34567890',
    cnss: '9876543',
    vatRateFuel: 10,       
    vatRateLubricant: 20,  
    vatRateService: 20     
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>([
    { id: 'ESPECES', label: 'ESPÈCES', isActive: true, isSystem: true },
    { id: 'CARTE_BANCAIRE', label: 'TPE / CARTE', isActive: true, isSystem: true },
    { id: 'CHEQUE', label: 'CHÈQUE', isActive: true, isSystem: true },
    { id: 'VIREMENT', label: 'VIREMENT', isActive: true, isSystem: true },
    { id: 'CREDIT', label: 'CRÉDIT / ENCOURS', isActive: true, isSystem: true },
    { id: 'CARTE_CARBURANT', label: 'CARTE CARBURANT', isActive: true, isSystem: false }
  ]);

  const [fuelStocks, setFuelStocks] = useState<FuelStock[]>(MOCK_FUEL_STOCKS);
  const [lubricants, setLubricants] = useState<LubricantStock[]>(MOCK_LUBRICANTS);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [banks, setBanks] = useState<BankAccount[]>([
    { id: 'b1', name: 'ATTIJARIWAFA BANK', rib: '007 780 0012345678901234 56', balance: 450000 },
  ]);
  const [customers, setCustomers] = useState<AccountCustomer[]>([
    { id: 'c1', name: 'Transport Souss', contact: '0600112233', balance: 0, limit: 50000, ice: '123456789012345' },
    { id: 'c2', name: 'Taxi Alliance', contact: '0611223344', balance: 0, limit: 20000 }
  ]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: 's1', name: 'VIVO ENERGY', contact: '0522334455', balance: 0, category: 'PETROLIER', ice: '999888777666555' }
  ]);
  const [pumps, setPumps] = useState<Pump[]>([
    { id: 'P1', name: 'Pompe 1', fuelType: 'Sans Plomb', lastIndex: 12450.5, tankId: 't1', status: 'Active' },
    { id: 'P2', name: 'Pompe 2', fuelType: 'Gasoil', lastIndex: 89000.2, tankId: 't2', status: 'Active' },
  ]);

  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.username === loginUsername && u.password === loginPassword);
    if (user) {
      setCurrentUser(user);
    } else {
      setLoginError("Identifiants incorrects.");
    }
  };

  const handleAddPayment = (p: Payment) => setPayments(prev => [p, ...prev]);

  const handleNavigate = (tab: string, subTab?: string) => {
    setActiveTab(tab);
    if (subTab) {
      setActiveSettingsSubTab(subTab);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stationConfig={stationConfig} fuelStocks={fuelStocks} lubricants={lubricants} customers={customers} suppliers={suppliers} invoices={invoices} expenses={expenses} payments={payments} onAddPayment={handleAddPayment} />;
      case 'shift':
        return <ShiftWizard pumps={pumps} fuelStocks={fuelStocks} lubricants={lubricants} customers={customers} currentUser={currentUser!} onComplete={() => setActiveTab('dashboard')} currency={stationConfig.currency} invoices={invoices} expenses={expenses} payments={payments} stationConfig={stationConfig} />;
      case 'sales':
        return <InvoicesManager 
          mode={InvoiceType.SALE}
          invoices={invoices} 
          onAddInvoice={(inv) => setInvoices(prev => [inv, ...prev])} 
          fuelStocks={fuelStocks} 
          lubricants={lubricants} 
          customers={customers} 
          suppliers={suppliers}
          setCustomers={setCustomers}
          setSuppliers={setSuppliers}
          currency={stationConfig.currency} 
          stationConfig={stationConfig}
          paymentMethods={paymentMethods}
        />;
      case 'purchases':
        return <InvoicesManager 
          mode={InvoiceType.PURCHASE}
          invoices={invoices} 
          onAddInvoice={(inv) => setInvoices(prev => [inv, ...prev])} 
          fuelStocks={fuelStocks} 
          lubricants={lubricants} 
          customers={customers} 
          suppliers={suppliers}
          setCustomers={setCustomers}
          setSuppliers={setSuppliers}
          currency={stationConfig.currency} 
          stationConfig={stationConfig}
          paymentMethods={paymentMethods}
        />;
      case 'settlements':
        return <SettlementsManager customers={customers} suppliers={suppliers} banks={banks} payments={payments} onAddPayment={handleAddPayment} currency={stationConfig.currency} paymentMethods={paymentMethods} />;
      case 'lubricants':
        return <LubricantsManager lubricants={lubricants} setLubricants={setLubricants} currency={stationConfig.currency} />;
      case 'expenses':
        return <ExpensesManager expenses={expenses} onAddExpense={(exp) => setExpenses(prev => [exp, ...prev])} currency={stationConfig.currency} />;
      case 'bank':
        return <BankManager banks={banks} payments={payments} customers={customers} suppliers={suppliers} onAddPayment={handleAddPayment} currency={stationConfig.currency} paymentMethods={paymentMethods} />;
      case 'reports':
        return <FinancialReports invoices={invoices} expenses={expenses} payments={payments} currency={stationConfig.currency} />;
      case 'help':
        return <HelpCenter />;
      case 'settings':
        return <SettingsManager 
          activeSubTab={activeSettingsSubTab}
          setActiveSubTab={setActiveSettingsSubTab}
          currentUser={currentUser!} users={users} onAddUser={(u) => setUsers(prev => [...prev, u])} onUpdateUser={(u) => setUsers(prev => prev.map(ux => ux.id === u.id ? u : ux))} onRemoveUser={(id) => setUsers(prev => prev.filter(u => u.id !== id))} onUpdatePassword={(id, p) => setUsers(prev => prev.map(u => u.id === id ? {...u, password: p} : u))} stationConfig={stationConfig} setStationConfig={setStationConfig} fuelStocks={fuelStocks} setFuelStocks={setFuelStocks} pumps={pumps} setPumps={setPumps} customers={customers} setCustomers={setCustomers} suppliers={suppliers} setSuppliers={setSuppliers} lubricants={lubricants} setLubricants={setLubricants} banks={banks} setBanks={setBanks} paymentMethods={paymentMethods} setPaymentMethods={setPaymentMethods} 
        />;
      default:
        return <Dashboard stationConfig={stationConfig} fuelStocks={fuelStocks} lubricants={lubricants} customers={customers} suppliers={suppliers} invoices={invoices} expenses={expenses} payments={payments} onAddPayment={handleAddPayment} />;
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-md text-center">
          <div className="bg-indigo-600 p-5 rounded-[2rem] shadow-2xl shadow-indigo-500/20 mb-8 inline-block">
            <Fuel className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-white text-4xl font-black tracking-tighter mb-2 uppercase italic">Mahattati Pro</h1>
          <p className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em] mb-12">Gestion de Station-Service • {APP_VERSION}</p>
          
          <form onSubmit={handleLogin} className="bg-white rounded-[3rem] p-10 shadow-2xl space-y-6 text-left border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none font-black text-6xl rotate-12">محطتي</div>
            {loginError && <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-xs font-bold border border-rose-100">{loginError}</div>}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Identifiant Agent</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input type="text" value={loginUsername} onChange={(e) => setLoginUsername(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold focus:ring-4 focus:ring-indigo-500/10" placeholder="ex: admin" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Code Secret</label>
                <div className="relative">
                  <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold focus:ring-4 focus:ring-indigo-500/10" placeholder="••••" required />
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-500/30 transition-all active:scale-95 uppercase tracking-widest text-xs">
                Accéder au Système
              </button>
            </div>
          </form>
          <div className="mt-8 space-y-1">
            <p className="text-slate-300 text-xs font-black uppercase tracking-widest">{stationConfig.stationName}</p>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Conforme à la loi de finances 2026 • Royaume du Maroc</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      user={currentUser} 
      onLogout={() => setCurrentUser(null)} 
      activeTab={activeTab} 
      setActiveTab={handleNavigate}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
