"use client";

import React, { useState } from 'react';
import { 
  Users, 
  Plus,
  Mail,
  Shield,
  MoreHorizontal,
  X,
  Check,
  Clock,
  Award,
  UserPlus
} from 'lucide-react';

const teamMembers = [
  { id: 1, name: 'Joe Smith', email: 'joe@joescoffee.com', role: 'Owner', status: 'active', avatar: 'JS', responses: 342, lastActive: '2 min ago' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@joescoffee.com', role: 'Admin', status: 'active', avatar: 'SJ', responses: 156, lastActive: '1 hour ago' },
  { id: 3, name: 'Mike Chen', email: 'mike@joescoffee.com', role: 'Manager', status: 'active', avatar: 'MC', responses: 89, lastActive: '3 hours ago' },
  { id: 4, name: 'Emily Davis', email: 'emily@joescoffee.com', role: 'Staff', status: 'pending', avatar: 'ED', responses: 0, lastActive: 'Never' },
];

const roles = [
  { name: 'Owner', description: 'Full access to all features and billing', color: '#FEFF9F' },
  { name: 'Admin', description: 'Full access except billing management', color: '#82E9A8' },
  { name: 'Manager', description: 'Manage reviews, campaigns, and team', color: '#A1EEF3' },
  { name: 'Staff', description: 'Respond to reviews and view analytics', color: '#FBCFE0' },
];

export default function TeamPage() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Staff');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Team</h1>
          <p className="text-[#005446]/60 text-sm">Manage your team members and their permissions.</p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Team Members', value: '4', icon: Users, color: '#82E9A8' },
          { label: 'Pending Invites', value: '1', icon: Mail, color: '#FEFF9F' },
          { label: 'Total Responses', value: '587', icon: Award, color: '#A1EEF3' },
          { label: 'Avg Response Time', value: '2.4h', icon: Clock, color: '#FBCFE0' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-5 shadow-[3px_3px_0px_#005446]">
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="w-10 h-10 rounded-xl border-2 border-[#005446] flex items-center justify-center"
                style={{ backgroundColor: stat.color }}
              >
                <stat.icon className="w-5 h-5 text-[#005446]" />
              </div>
            </div>
            <p className="text-[#005446]/60 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-[#005446] font-black text-2xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[4px_4px_0px_#005446] overflow-hidden">
          <div className="px-6 py-4 border-b-2 border-[#005446]">
            <h2 className="text-[#005446] font-black text-lg uppercase">Team Members</h2>
          </div>
          <div className="divide-y divide-[#005446]/10">
            {teamMembers.map((member) => (
              <div key={member.id} className="p-6 hover:bg-[#82E9A8]/5 transition-colors">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 border-2 border-[#005446] rounded-full flex items-center justify-center ${
                      member.status === 'active' ? 'bg-[#82E9A8]' : 'bg-[#FBCFE0]'
                    }`}>
                      <span className="text-[#005446] font-black">{member.avatar}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-[#005446] font-black">{member.name}</h3>
                        {member.status === 'pending' && (
                          <span className="px-2 py-0.5 bg-[#FEFF9F] border border-[#005446] rounded-full text-[10px] font-bold text-[#005446]">
                            Pending
                          </span>
                        )}
                      </div>
                      <p className="text-[#005446]/60 text-sm">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                      <p className="text-[#005446] font-bold text-sm">{member.responses} responses</p>
                      <p className="text-[#005446]/60 text-xs">Last active: {member.lastActive}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border border-[#005446] ${
                      member.role === 'Owner' ? 'bg-[#FEFF9F]' : 
                      member.role === 'Admin' ? 'bg-[#82E9A8]' : 
                      member.role === 'Manager' ? 'bg-[#A1EEF3]' : 'bg-[#FBCFE0]'
                    }`}>
                      {member.role}
                    </span>
                    <button className="text-[#005446]/40 hover:text-[#005446]">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-[#005446]" />
              <h3 className="text-[#005446] font-black text-lg uppercase">Roles</h3>
            </div>
            <div className="space-y-3">
              {roles.map((role, i) => (
                <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-8 h-8 rounded-lg border-2 border-[#005446] flex items-center justify-center"
                      style={{ backgroundColor: role.color }}
                    >
                      <Shield className="w-4 h-4 text-[#005446]" />
                    </div>
                    <span className="text-[#005446] font-black">{role.name}</span>
                  </div>
                  <p className="text-[#005446]/60 text-sm">{role.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h3 className="text-[#005446] font-black text-lg uppercase mb-4">Top Performers</h3>
            <div className="space-y-3">
              {teamMembers.filter(m => m.status === 'active').slice(0, 3).map((member, i) => (
                <div key={member.id} className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg border-2 border-[#005446] flex items-center justify-center font-black ${
                    i === 0 ? 'bg-[#FEFF9F]' : i === 1 ? 'bg-[#C0C0C0]' : 'bg-[#CD7F32]'
                  }`}>
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-[#005446] font-bold text-sm">{member.name}</p>
                    <p className="text-[#005446]/60 text-xs">{member.responses} responses</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b-2 border-[#005446]">
              <h2 className="text-[#005446] font-black text-xl uppercase">Invite Team Member</h2>
              <button onClick={() => setShowInviteModal(false)} className="text-[#005446]/60 hover:text-[#005446]">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                  placeholder="colleague@company.com"
                />
              </div>
              <div>
                <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Role
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {roles.filter(r => r.name !== 'Owner').map((role) => (
                    <button
                      key={role.name}
                      onClick={() => setInviteRole(role.name)}
                      className={`flex items-center gap-2 p-3 border-2 border-[#005446] rounded-xl transition-colors ${
                        inviteRole === role.name ? 'bg-[#82E9A8]' : 'bg-white hover:bg-[#82E9A8]/20'
                      }`}
                    >
                      <div 
                        className="w-6 h-6 rounded-md border-2 border-[#005446] flex items-center justify-center"
                        style={{ backgroundColor: role.color }}
                      >
                        {inviteRole === role.name && <Check className="w-3 h-3 text-[#005446]" />}
                      </div>
                      <span className="text-[#005446] font-bold text-sm">{role.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 pt-4">
                <button 
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446]"
                >
                  Send Invite
                </button>
                <button 
                  onClick={() => setShowInviteModal(false)}
                  className="px-6 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}