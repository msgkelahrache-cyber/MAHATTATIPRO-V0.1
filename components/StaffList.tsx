
import React from 'react';
import { StaffMember } from '../types';
import { User, Phone, Mail, MoreHorizontal } from 'lucide-react';

const mockStaff: StaffMember[] = [
  { id: 'S1', name: 'Ahmed Mansouri', role: 'Manager', status: 'Online' },
  { id: 'S2', name: 'Karim Alaoui', role: 'Attendant', status: 'Online' },
  { id: 'S3', name: 'Siham Benani', role: 'Accountant', status: 'Offline' },
  { id: 'S4', name: 'Omar El Fassi', role: 'Attendant', status: 'Online' },
];

const StaffList: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
       <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Staff</h1>
          <p className="text-slate-500 text-sm">Team roles and availability.</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-md active:scale-95">
          Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockStaff.map((person) => (
          <div key={person.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5 group">
            <div className="relative">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
                <User size={28} />
              </div>
              <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                person.status === 'Online' ? 'bg-green-500' : 'bg-slate-300'
              }`}></div>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">{person.name}</h3>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{person.role}</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                <Phone size={18} />
              </button>
              <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                <Mail size={18} />
              </button>
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffList;
