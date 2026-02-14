
import React, { useState } from 'react';
import { ShieldCheck, MessageSquareText, FileText, Download, Landmark, Calculator, Loader2 } from 'lucide-react';
import { getComplianceAdvice } from '../services/geminiService';

const ComplianceModule: React.FC = () => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAskGemini = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsLoading(true);
    setAnswer('');
    const result = await getComplianceAdvice(query);
    setAnswer(result);
    setIsLoading(false);
  };

  const fastActions = [
    { label: "Déclaration TVA (Mensuelle)", icon: Calculator, color: "indigo" },
    { label: "Rapport de Ventes ICE", icon: FileText, color: "blue" },
    { label: "Grand Livre de Caisse", icon: Landmark, color: "purple" },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Module de Conformité DGI 2026</h2>
          <p className="text-slate-500">Optimisation fiscale et sécurité juridique</p>
        </div>
        <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 flex">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Auto-Audit</button>
          <button className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium">Historique</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Compliance Tools */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <ShieldCheck className="text-indigo-600" /> État des Obligations Fiscales
            </h3>
            <div className="space-y-4">
              {[
                { label: "Identifiant Commun de l'Entreprise (ICE)", status: "Configuré", desc: "Mandat obligatoire sur toutes les factures." },
                { label: "Calcul de la TVA (Article 125)", status: "Conforme", desc: "Calcul automatique basé sur les taux 2026." },
                { label: "Archivage Numérique (10 ans)", status: "Actif", desc: "Sauvegarde sécurisée conforme à la réglementation." }
              ].map((item, i) => (
                <div key={i} className="flex items-start justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <h5 className="font-bold text-slate-800">{item.label}</h5>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-full tracking-wider">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rapid Reports */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {fastActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-300 hover:shadow-md transition-all group flex flex-col items-center text-center">
                  <div className={`p-3 rounded-xl bg-${action.color}-50 text-${action.color}-600 mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon size={24} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{action.label}</span>
                  <span className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 uppercase font-semibold">
                    <Download size={10} /> Générer PDF
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gemini AI Advisor */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 rounded-2xl shadow-lg text-white">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MessageSquareText className="text-indigo-300" /> Assistant Fiscal IA
            </h3>
            <p className="text-indigo-200 text-xs mb-6">
              Posez vos questions sur le CGI 2026 et les obligations des stations-service au Maroc.
            </p>
            
            <form onSubmit={handleAskGemini} className="space-y-4">
              <div className="relative">
                <textarea 
                  className="w-full bg-indigo-950/50 border border-indigo-700 rounded-xl p-3 text-sm text-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[100px] placeholder:text-indigo-400/50"
                  placeholder="Ex: Quelles sont les nouvelles règles pour la TVA récupérable sur le gasoil ?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg flex justify-center items-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Consulter l'expert"}
              </button>
            </form>

            {answer && (
              <div className="mt-6 bg-white/10 rounded-xl p-4 border border-white/10 animate-fadeIn">
                <h5 className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">Réponse Expert</h5>
                <p className="text-sm leading-relaxed text-indigo-50">
                  {answer}
                </p>
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
            <h5 className="text-amber-800 font-bold text-sm mb-2 flex items-center gap-1">
               Calendrier Fiscal
            </h5>
            <div className="space-y-3">
               {[
                 { date: "20 Juin", task: "Déclaration TVA Mai 2024" },
                 { date: "30 Juin", task: "2ème Acompte IS" },
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="bg-white px-2 py-1 rounded text-[10px] font-bold text-amber-600 border border-amber-200">{item.date}</div>
                   <span className="text-xs text-amber-900 font-medium">{item.task}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceModule;
