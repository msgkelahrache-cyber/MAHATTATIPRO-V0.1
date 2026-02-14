
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { User, UserRole } from '../types';
import AIAgent from './AIAgent';
import { 
  LayoutDashboard, 
  Fuel, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  FileText,
  Receipt,
  Landmark,
  PieChart,
  ClipboardCheck,
  Droplets,
  Coins,
  ShoppingCart,
  Truck,
  HelpCircle,
  Search,
  Command,
  ChevronRight,
  ShieldCheck,
  Users,
  Zap,
  CreditCard,
  Target
} from 'lucide-react';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string, subTab?: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, children, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const normalizeString = (str: string) => {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  };

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE, UserRole.AGENT_SAISIE], showInBottom: true, desc: 'Vue d\'ensemble et chiffres clés', keywords: 'stats accueil general principal' },
    { id: 'shift', label: 'Clôture (Shift)', icon: ClipboardCheck, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.AGENT_SAISIE], showInBottom: true, desc: 'Relève d\'index et fin de journée', keywords: 'index inventaire fermeture pompiste' },
    { id: 'sales', label: 'Ventes (Clients)', icon: ShoppingCart, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE, UserRole.AGENT_SAISIE], showInBottom: true, desc: 'Facturation client et devis', keywords: 'facture devis bl client ice' },
    { id: 'purchases', label: 'Achats (Fournisseurs)', icon: Truck, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE, UserRole.AGENT_SAISIE], showInBottom: true, desc: 'Réception et factures achats', keywords: 'fournisseur commande stock entree' },
    { id: 'settlements', label: 'Règlements', icon: Coins, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE], showInBottom: true, desc: 'Suivi des paiements encaissés/payés', keywords: 'reglement encaissement cheque virement argent' },
    { id: 'lubricants', label: 'Lubrifiants', icon: Droplets, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.AGENT_SAISIE], showInBottom: false, desc: 'Stock et catalogue des huiles', keywords: 'huile graisse vidange bidon' },
    { id: 'bank', label: 'Banque', icon: Landmark, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE], showInBottom: false, desc: 'Réconciliation et soldes bancaires', keywords: 'rib compte solde rapprochement' },
    { id: 'expenses', label: 'Dépenses', icon: Receipt, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE], showInBottom: false, desc: 'Frais de gestion et petites dépenses', keywords: 'charges facture frais divers' },
    { id: 'reports', label: 'Rapports', icon: PieChart, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE], showInBottom: false, desc: 'Analytique et comptabilité', keywords: 'bilan tva profit analyse' },
    { id: 'help', label: 'Aide & Guide', icon: HelpCircle, roles: [UserRole.ADMIN, UserRole.GERANT, UserRole.COMPTABLE, UserRole.AGENT_SAISIE], showInBottom: true, desc: 'Migration Excel et mode d\'emploi', keywords: 'tutoriel documentation faq migration excel' },
    { id: 'settings', label: 'Configuration', icon: Settings, roles: [UserRole.ADMIN], showInBottom: false, desc: 'Paramètres station, agents, cuves, pompes et TVA', keywords: 'tva ice adresse rib banques cuves pompes agents utilisateurs' },
  ];

  const searchableIndex = useMemo(() => {
    const baseItems = menuItems.map(item => ({ ...item, targetTab: item.id, targetSubTab: undefined }));
    
    const configSubItems = [
      { id: 'conf-tva', label: 'Configuration > TVA', icon: ShieldCheck, roles: [UserRole.ADMIN], desc: 'Taux de TVA carburants et lubrifiants', keywords: 'tva taxe impôt fiscalite article 145', targetTab: 'settings', targetSubTab: 'general' },
      { id: 'conf-banks', label: 'Configuration > Banques', icon: Landmark, roles: [UserRole.ADMIN], desc: 'RIB et soldes des comptes bancaires', keywords: 'rib compte solde banque', targetTab: 'settings', targetSubTab: 'banks' },
      { id: 'conf-payments', label: 'Configuration > Règlements', icon: CreditCard, roles: [UserRole.ADMIN], desc: 'Modes de paiement (Espèces, TPE, etc.)', keywords: 'reglement paiement tpe especes carte', targetTab: 'settings', targetSubTab: 'payment-methods' },
      { id: 'conf-tanks', label: 'Configuration > Cuves', icon: Fuel, roles: [UserRole.ADMIN], desc: 'Capacités et produits des réservoirs', keywords: 'cuve reservoir stock fuel', targetTab: 'settings', targetSubTab: 'tanks' },
      { id: 'conf-pumps', label: 'Configuration > Pompes', icon: Zap, roles: [UserRole.ADMIN], desc: 'Paramétrage des pistolets et compteurs', keywords: 'pompe pistolet index compteur', targetTab: 'settings', targetSubTab: 'pumps' },
      { id: 'conf-agents', label: 'Configuration > Agents', icon: Users, roles: [UserRole.ADMIN], desc: 'Gestion des comptes et permissions', keywords: 'agent utilisateur mot de passe acces', targetTab: 'settings', targetSubTab: 'users' },
    ];

    return [...baseItems, ...configSubItems];
  }, []);

  const filteredMenu = menuItems.filter(item => item.roles.includes(user.role));
  const bottomNavItems = filteredMenu.filter(item => item.showInBottom);

  const searchResults = useMemo(() => {
    const query = normalizeString(searchQuery);
    if (!query) return [];

    return searchableIndex
      .filter(item => item.roles.includes(user.role))
      .filter(item => {
        const label = normalizeString(item.label);
        const desc = normalizeString(item.desc);
        const keywords = normalizeString(item.keywords || '');
        return label.includes(query) || desc.includes(query) || keywords.includes(query);
      });
  }, [searchQuery, user.role, searchableIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setSearchQuery('');
        setIsSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 text-white p-6 shrink-0 z-30">
        <div className="flex items-center gap-4 px-2 mb-12">
          <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-xl rotate-3">
            <Fuel className="w-8 h-8" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tighter uppercase italic block leading-none text-white">Mahattati Pro</span>
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Édition Pilot Maroc</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] transition-all duration-300 ${
                activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 translate-x-1'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className={`w-6 h-6 shrink-0 ${activeTab === item.id ? 'text-white' : 'text-slate-500'}`} />
              <span className="font-black text-xs uppercase tracking-[0.15em] text-left leading-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-4 px-4 py-4 bg-slate-800/40 rounded-[2rem] border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center font-black text-white text-xl">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black truncate text-white uppercase italic tracking-tight">{user.name}</p>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{user.role.replace('_', ' ')}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between px-2">
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 text-rose-400 hover:text-rose-300 transition-all font-black text-[10px] uppercase tracking-widest"
            >
              <LogOut className="w-4 h-4" />
              <span>Quitter</span>
            </button>
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">v 0.1 Pilot</span>
          </div>
        </div>
      </aside>

      <div className="flex flex-col flex-1 overflow-hidden relative">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 md:h-20 flex items-center justify-between px-6 lg:px-12 shrink-0 z-20 sticky top-0">
          <div className="flex items-center gap-4 flex-1">
            <button className="lg:hidden p-2 text-slate-600 bg-slate-100 rounded-xl" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="hidden md:block">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5">Session en cours</p>
              <h2 className="text-xs font-black uppercase italic tracking-tight text-slate-900">Mahattati Pro Management</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="relative p-3 text-slate-500 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all">
                <Bell className="w-5 h-5 md:w-6 h-6" />
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
             </button>
          </div>
        </header>

        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col p-8 lg:hidden animate-in fade-in duration-300">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-indigo-600 p-2 rounded-xl"><Fuel className="w-8 h-8" /></div>
                <span className="text-3xl font-black italic uppercase tracking-tighter">Mahattati Pro</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white bg-white/10 p-3 rounded-full"><X className="w-8 h-8" /></button>
            </div>
            <nav className="flex-1 space-y-3 overflow-y-auto">
              {filteredMenu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-5 p-5 rounded-[2rem] text-lg font-black uppercase tracking-widest transition-all ${
                    activeTab === item.id ? 'bg-indigo-600 text-white' : 'text-slate-500'
                  }`}
                >
                  <item.icon className="w-7 h-7" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        )}

        <AIAgent user={user} activeTab={activeTab} />

        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 pb-32 lg:pb-12">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
