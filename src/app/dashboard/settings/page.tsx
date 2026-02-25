"use client";

import React, { useState } from 'react';
import { 
  Building2, 
  CreditCard, 
  Bell, 
  Key,
  Globe,
  Palette,
  Shield,
  ChevronRight,
  Check
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Building2 },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'integrations', label: 'Integrations', icon: Globe },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Settings</h1>
        <p className="text-[#005446]/60 text-sm">Manage your account and preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-4 shadow-[4px_4px_0px_#005446] h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#82E9A8] text-[#005446]'
                    : 'text-[#005446]/70 hover:bg-[#005446]/5 hover:text-[#005446]'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-bold text-sm">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
                <h2 className="text-[#005446] font-black text-lg uppercase mb-6">Business Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                      Business Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Joe's Coffee"
                      className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="joe@joescoffee.com"
                        className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      defaultValue="123 Main St, San Francisco, CA 94102"
                      className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                    />
                  </div>
                </div>
                <button className="mt-6 px-6 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446]">
                  Save Changes
                </button>
              </div>

              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
                <h2 className="text-[#005446] font-black text-lg uppercase mb-6">Timezone & Language</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                      Timezone
                    </label>
                    <select className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium">
                      <option>Pacific Time (PT)</option>
                      <option>Mountain Time (MT)</option>
                      <option>Central Time (CT)</option>
                      <option>Eastern Time (ET)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                      Language
                    </label>
                    <select className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-[#005446] font-black text-2xl">Professional Plan</h2>
                    <p className="text-[#005446]/70">$99/month • Renews Jan 15, 2025</p>
                  </div>
                  <button className="px-6 py-2 bg-[#F8F7F3] text-[#005446] font-bold border-2 border-[#005446] rounded-xl">
                    Upgrade
                  </button>
                </div>
                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
                    <p className="text-[#005446]/60 text-sm font-bold mb-1">Locations Used</p>
                    <p className="text-[#005446] font-black text-xl">2 of 3</p>
                  </div>
                  <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
                    <p className="text-[#005446]/60 text-sm font-bold mb-1">Platforms</p>
                    <p className="text-[#005446] font-black text-xl">All 20+</p>
                  </div>
                  <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
                    <p className="text-[#005446]/60 text-sm font-bold mb-1">Team Members</p>
                    <p className="text-[#005446] font-black text-xl">5 of 10</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
                <h2 className="text-[#005446] font-black text-lg uppercase mb-6">Payment Method</h2>
                <div className="flex items-center gap-4 p-4 bg-white border-2 border-[#005446] rounded-xl">
                  <div className="w-12 h-8 bg-[#005446] rounded flex items-center justify-center">
                    <span className="text-[#F8F7F3] font-bold text-xs">VISA</span>
                  </div>
                  <div>
                    <p className="text-[#005446] font-bold">•••• •••• •••• 4242</p>
                    <p className="text-[#005446]/60 text-sm">Expires 12/26</p>
                  </div>
                  <button className="ml-auto text-[#005446] font-bold text-sm hover:underline">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
              <h2 className="text-[#005446] font-black text-lg uppercase mb-6">Connected Platforms</h2>
              <div className="space-y-4">
                {[
                  { name: 'Google Business Profile', status: 'connected', color: '#82E9A8' },
                  { name: 'Yelp for Business', status: 'connected', color: '#FF6B6B' },
                  { name: 'Facebook Pages', status: 'connected', color: '#A1EEF3' },
                  { name: 'TripAdvisor', status: 'not_connected', color: '#FEFF9F' },
                  { name: 'Trustpilot', status: 'not_connected', color: '#82E9A8' },
                ].map((platform, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white border-2 border-[#005446] rounded-xl">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-10 h-10 rounded-lg border-2 border-[#005446] flex items-center justify-center"
                        style={{ backgroundColor: platform.color }}
                      >
                        <span className="text-[#005446] font-black text-sm">{platform.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-[#005446] font-bold">{platform.name}</p>
                        <p className="text-[#005446]/60 text-sm">
                          {platform.status === 'connected' ? 'Connected' : 'Not connected'}
                        </p>
                      </div>
                    </div>
                    {platform.status === 'connected' ? (
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-[#82E9A8] border border-[#005446] rounded-full text-xs font-bold text-[#005446] flex items-center gap-1">
                          <Check className="w-3 h-3" /> Connected
                        </span>
                        <button className="text-[#005446]/60 hover:text-[#005446]">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <button className="px-4 py-2 bg-[#FEFF9F] text-[#005446] font-bold border-2 border-[#005446] rounded-xl">
                        Connect
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
              <h2 className="text-[#005446] font-black text-lg uppercase mb-6">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { label: 'New review alerts', description: 'Get notified when you receive a new review', enabled: true },
                  { label: 'Negative review alerts', description: 'Immediate alerts for reviews below 3 stars', enabled: true },
                  { label: 'Response reminders', description: 'Reminder when reviews need responses', enabled: true },
                  { label: 'Weekly digest', description: 'Weekly summary of your review performance', enabled: false },
                  { label: 'Campaign updates', description: 'Updates on campaign performance', enabled: true },
                ].map((notification, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white border-2 border-[#005446] rounded-xl">
                    <div>
                      <p className="text-[#005446] font-bold">{notification.label}</p>
                      <p className="text-[#005446]/60 text-sm">{notification.description}</p>
                    </div>
                    <button 
                      className={`w-14 h-8 rounded-full border-2 border-[#005446] transition-colors ${
                        notification.enabled ? 'bg-[#82E9A8]' : 'bg-[#F8F7F3]'
                      }`}
                    >
                      <div className={`w-6 h-6 bg-white border-2 border-[#005446] rounded-full transition-transform ${
                        notification.enabled ? 'translate-x-6' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
              <h2 className="text-[#005446] font-black text-lg uppercase mb-6">API Keys</h2>
              <div className="bg-[#FEFF9F]/30 border-2 border-dashed border-[#005446] rounded-xl p-4 mb-6">
                <p className="text-[#005446] text-sm">
                  Use API keys to integrate ReviewForge with your own applications. Keep your keys secure and never share them publicly.
                </p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-white border-2 border-[#005446] rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[#005446] font-bold">Production API Key</p>
                    <span className="px-2 py-1 bg-[#82E9A8] border border-[#005446] rounded-full text-xs font-bold text-[#005446]">Active</span>
                  </div>
                  <code className="block bg-[#005446] text-[#82E9A8] px-4 py-2 rounded-lg text-sm font-mono">
                    rf_live_••••••••••••••••••••••••••••
                  </code>
                </div>
              </div>
              <button className="mt-4 px-6 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446]">
                Generate New Key
              </button>
            </div>
          )}

          {(activeTab === 'branding' || activeTab === 'security') && (
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
              <h2 className="text-[#005446] font-black text-lg uppercase mb-6">
                {activeTab === 'branding' ? 'Brand Settings' : 'Security Settings'}
              </h2>
              <p className="text-[#005446]/60">Coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}