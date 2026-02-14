
import React, { useState } from 'react';
import { Building2, Landmark, ShieldCheck, Save, Fingerprint, MapPin } from 'lucide-react';

const Settings: React.FC = () => {
  const [stationInfo, setStationInfo] = useState({
    name: "Station Atlas Souss",
    ice: "001874256000084",
    if: "45874120",
    rc: "84755",
    patente: "12458790",
    address: "Avenue Hassan II, Agadir, Maroc",
    manager: "Ahmed Mansouri"
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">Paramètres Station</h2>
        <p className="text-slate-500 font-medium">Informations légales et fiscales obligatoires</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Building2 className="text-indigo-600" /> Profil de l'Entreprise
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nom de la Station (Enseigne)</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 font-semibold text-slate-700"
                  value={stationInfo.name}
                  onChange={(e) => setStationInfo({...stationInfo, name: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">ICE (15 chiffres)</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 font-mono text-indigo-600 font-bold"
                  value={stationInfo.ice}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Identifiant Fiscal (IF)</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={stationInfo.if}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registre Commerce (RC)</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={stationInfo.rc}
                />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Adresse Siège Social</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={stationInfo.address}
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-indigo-100">
                <Save size={20} /> Enregistrer les modifications
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-900 rounded-3xl p-8 text-white">
            <Fingerprint className="text-amber-400 mb-6" size={40} />
            <h4 className="text-xl font-bold mb-2">Certificat de Conformité</h4>
            <p className="text-indigo-200 text-sm leading-relaxed mb-6">
              Votre station est actuellement certifiée conforme à la loi de finances 2026. Toutes vos factures sont horodatées et sécurisées.
            </p>
            <div className="bg-white/10 rounded-2xl p-4 border border-white/10 flex items-center gap-4">
               <ShieldCheck className="text-green-400" />
               <div>
                 <div className="text-[10px] uppercase font-bold text-indigo-300 tracking-widest">Validité</div>
                 <div className="text-sm font-bold">Jusqu'au 31 Déc 2026</div>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Landmark className="text-slate-400" size={18} /> Banques liées
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-sm font-bold text-slate-700">Attijariwafa Bank</span>
                <span className="text-[10px] text-green-600 font-bold uppercase">Connecté</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-sm font-bold text-slate-700">BCP</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Optionnel</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
