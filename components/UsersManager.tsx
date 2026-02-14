
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { 
  UserPlus, UserCog, Key, Trash2, X, ShieldCheck, User as UserIcon, 
  ChevronRight, AlertCircle, Edit3, Fingerprint, Shield
} from 'lucide-react';

interface UsersManagerProps {
  currentUser: User;
  users: User[];
  onAddUser: (user: User) => void;
  onUpdateUser: (user: User) => void;
  onUpdatePassword: (userId: string, newPass: string) => void;
  onRemoveUser: (userId: string) => void;
}

const UsersManager: React.FC<UsersManagerProps> = ({ 
  currentUser, users, onAddUser, onUpdateUser, onUpdatePassword, onRemoveUser 
}) => {
  const [modalMode, setModalMode] = useState<'ADD' | 'EDIT' | null>(null);
  const [formData, setFormData] = useState<Partial<User & { password?: string }>>({ 
    name: '', 
    username: '', 
    password: '', 
    role: UserRole.AGENT_SAISIE 
  });

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return 'bg-rose-50 text-rose-600 border-rose-100';
      case UserRole.GERANT: return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case UserRole.COMPTABLE: return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-200';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return 'Administrateur';
      case UserRole.GERANT: return 'Gérant Station';
      case UserRole.COMPTABLE: return 'Comptable / Expert';
      case UserRole.AGENT_SAISIE: return 'Agent de Saisie';
      default: return role;
    }
  };

  const handleOpenEdit = (user: User) => {
    setFormData({ ...user, password: '' });
    setModalMode('EDIT');
  };

  const handleOpenAdd = () => {
    setFormData({ name: '', username: '', password: '', role: UserRole.AGENT_SAISIE });
    setModalMode('ADD');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'ADD') {
      onAddUser({
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name!,
        username: formData.username!,
        password: formData.password!,
        role: formData.role as UserRole
      });
    } else if (modalMode === 'EDIT') {
      onUpdateUser({
        id: formData.id!,
        name: formData.name!,
        username: formData.username!,
        role: formData.role as UserRole
      });
      if (formData.password) {
        onUpdatePassword(formData.id!, formData.password);
      }
    }
    setModalMode(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header with Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter flex items-center gap-3">
            <Shield className="text-indigo-600" />
            Gestion des Accès & Sécurité
          </h2>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
            Contrôlez qui peut accéder aux données de votre station
          </p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-indigo-600/20 transition-all active:scale-95"
        >
          <UserPlus size={18} />
          Créer un compte Agent
        </button>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {users.map((u) => (
          <div key={u.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-125 transition-transform duration-700">
              <UserIcon size={120} />
            </div>

            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-[1.25rem] bg-slate-900 text-white flex items-center justify-center font-black text-2xl italic shadow-lg">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-black text-slate-800 text-xl uppercase italic leading-none">{u.name}</h4>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">@{u.username}</span>
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border tracking-widest ${getRoleBadgeColor(u.role)}`}>
                      {getRoleLabel(u.role)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => handleOpenEdit(u)}
                  className="p-3 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-white hover:shadow-md rounded-xl transition-all border border-transparent hover:border-indigo-100"
                  title="Modifier l'agent"
                >
                  <Edit3 size={18} />
                </button>
                {u.id !== currentUser.id && (
                  <button 
                    onClick={() => onRemoveUser(u.id)}
                    className="p-3 bg-slate-50 text-slate-400 hover:text-rose-600 hover:bg-white hover:shadow-md rounded-xl transition-all border border-transparent hover:border-rose-100"
                    title="Supprimer l'agent"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>

            {u.id === currentUser.id && (
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] font-black uppercase text-emerald-600 tracking-widest">Session Actuelle</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Warning Box */}
      <div className="bg-amber-50 border border-amber-200 rounded-[2.5rem] p-8 flex items-center gap-6">
        <div className="bg-amber-100 p-4 rounded-2xl text-amber-600 shadow-inner">
          <AlertCircle size={24} />
        </div>
        <div>
          <h5 className="font-black text-amber-800 text-xs uppercase tracking-widest mb-1">Sécurité des accès</h5>
          <p className="text-amber-700/80 text-[10px] font-bold leading-relaxed max-w-2xl">
            Rappel : Ne partagez jamais vos identifiants. Chaque action (Vente, Shift, Dépense) est tracée au nom de l'agent connecté pour garantir la transparence de votre gestion.
          </p>
        </div>
      </div>

      {/* Modal ADD / EDIT */}
      {modalMode && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-indigo-600 text-white flex justify-between items-center relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter">
                  {modalMode === 'ADD' ? 'Créer un nouvel agent' : 'Modifier les accès'}
                </h3>
                <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mt-1">Configuration des permissions</p>
              </div>
              <button onClick={() => setModalMode(null)} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all relative z-10"><X /></button>
              <Fingerprint className="absolute -right-4 -bottom-4 text-white/10" size={120} />
            </div>
            
            <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Nom & Prénom</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-slate-800 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all" 
                      placeholder="Ex: Ahmed Mansouri" 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Identifiant (Username)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 font-bold">@</span>
                    <input 
                      className="w-full pl-10 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-mono font-black text-slate-800 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all" 
                      placeholder="ahmed_m" 
                      value={formData.username} 
                      onChange={e => setFormData({...formData, username: e.target.value.toLowerCase().replace(/\s/g, '_')})} 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Rôle & Permissions</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <select 
                    className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-slate-800 focus:ring-4 focus:ring-indigo-500/5 outline-none appearance-none cursor-pointer transition-all"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                    required
                  >
                    <option value={UserRole.AGENT_SAISIE}>Agent de Saisie (Pompiste / Caissier)</option>
                    <option value={UserRole.GERANT}>Gérant (Gestion stocks & shifts)</option>
                    <option value={UserRole.COMPTABLE}>Comptable (Lecture rapports & TVA)</option>
                    <option value={UserRole.ADMIN}>Administrateur (Contrôle total)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">
                  {modalMode === 'EDIT' ? 'Changer le code secret (Optionnel)' : 'Définir un code secret'}
                </label>
                <div className="relative">
                  <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-mono font-black text-indigo-600 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all" 
                    type="password" 
                    placeholder="••••••••" 
                    value={formData.password} 
                    onChange={e => setFormData({...formData, password: e.target.value})} 
                    required={modalMode === 'ADD'} 
                  />
                </div>
                {modalMode === 'EDIT' && <p className="text-[9px] text-slate-400 px-2 italic font-medium">Laissez vide pour conserver le code actuel.</p>}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="flex-1 py-5 bg-slate-100 text-slate-500 hover:bg-slate-200 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all"
                >
                  Annuler
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-indigo-600/20 transition-all active:scale-95"
                >
                  {modalMode === 'ADD' ? 'Valider et Créer' : 'Sauvegarder les modifications'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManager;
