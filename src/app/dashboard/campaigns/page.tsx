"use client";

import React, { useState } from 'react';
import { 
  Send, 
  Plus,
  MoreHorizontal,
  Users,
  Zap,
  Clock,
  CheckCircle,
  PauseCircle,
  PlayCircle,
  QrCode,
  Mail,
  MessageSquare,
  Globe,
  X,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Calendar,
  Target,
  Edit3,
  Trash2,
  Copy
} from 'lucide-react';

interface Campaign {
  id: number;
  name: string;
  type: string;
  status: string;
  sent: number;
  responses: number;
  rate: number;
  lastSent: string;
  message?: string;
  trigger?: string;
}

const initialCampaigns: Campaign[] = [
  { id: 1, name: 'Post-Purchase Follow Up', type: 'SMS', status: 'active', sent: 1247, responses: 892, rate: 71.5, lastSent: '2 hours ago', message: 'Thanks for visiting! Would you mind sharing your experience?', trigger: 'After purchase' },
  { id: 2, name: 'Happy Hour Visitors', type: 'Email', status: 'active', sent: 534, responses: 312, rate: 58.4, lastSent: '1 day ago', message: 'We hope you enjoyed happy hour!', trigger: '24h after visit' },
  { id: 3, name: 'VIP Customer Request', type: 'SMS', status: 'paused', sent: 89, responses: 67, rate: 75.3, lastSent: '3 days ago', message: 'As a VIP, your feedback means the world to us!', trigger: 'Manual' },
  { id: 4, name: 'New Location Launch', type: 'Email', status: 'completed', sent: 2500, responses: 1890, rate: 75.6, lastSent: '1 week ago', message: 'Check out our new location!', trigger: 'One-time' },
  { id: 5, name: 'Weekend Brunch QR', type: 'QR Code', status: 'active', sent: 445, responses: 298, rate: 67.0, lastSent: '5 hours ago', trigger: 'QR Scan' },
];

const collectionMethods = [
  { icon: MessageSquare, label: 'SMS', description: 'Text message campaigns', color: '#82E9A8' },
  { icon: Mail, label: 'Email', description: 'Email sequences', color: '#FBCFE0' },
  { icon: QrCode, label: 'QR Code', description: 'Scannable codes', color: '#FEFF9F' },
  { icon: Globe, label: 'Widget', description: 'Embed on website', color: '#A1EEF3' },
];

const triggers = [
  { value: 'after_purchase', label: 'After Purchase', description: 'Send immediately after a transaction' },
  { value: 'delay_1h', label: '1 Hour After Visit', description: 'Give time for experience to settle' },
  { value: 'delay_24h', label: '24 Hours After Visit', description: 'Next-day follow up' },
  { value: 'manual', label: 'Manual Send', description: 'You choose when to send' },
  { value: 'recurring', label: 'Recurring Weekly', description: 'Send every week to new customers' },
];

const messageTemplates = [
  { name: 'Friendly', message: "Hey {name}! 👋 Thanks for stopping by. We'd love to hear what you thought! Leave us a quick review?" },
  { name: 'Professional', message: "Dear {name}, Thank you for choosing us. Your feedback helps us improve. Would you mind sharing your experience?" },
  { name: 'Casual', message: "Hi {name}! Hope you had a great time with us. Got a minute to leave a review? It really helps!" },
  { name: 'Incentive', message: "Thanks for visiting, {name}! Leave a review and get 10% off your next order. We value your feedback!" },
];

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [selectedMethod, setSelectedMethod] = useState('');
  const [campaignName, setCampaignName] = useState('');
  const [selectedTrigger, setSelectedTrigger] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const resetModal = () => {
    setShowModal(false);
    setModalStep(1);
    setSelectedMethod('');
    setCampaignName('');
    setSelectedTrigger('');
    setCustomMessage('');
  };

  const handleCreateCampaign = () => {
    const newCampaign: Campaign = {
      id: Date.now(),
      name: campaignName || `New ${selectedMethod} Campaign`,
      type: selectedMethod,
      status: 'active',
      sent: 0,
      responses: 0,
      rate: 0,
      lastSent: 'Just created',
      message: customMessage,
      trigger: triggers.find(t => t.value === selectedTrigger)?.label || 'Manual'
    };
    setCampaigns([newCampaign, ...campaigns]);
    resetModal();
  };

  const toggleCampaignStatus = (id: number) => {
    setCampaigns(campaigns.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'active' ? 'paused' : 'active' };
      }
      return c;
    }));
  };

  const deleteCampaign = (id: number) => {
    setCampaigns(campaigns.filter(c => c.id !== id));
  };

  const generateAIMessage = async () => {
    setIsGeneratingAI(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const templates = [
      `Hey there! 🌟 We noticed you visited us recently. Your opinion matters! Would you take a moment to share your experience? Every review helps us serve you better!`,
      `Thanks for choosing us! We hope you had an amazing time. Mind leaving a quick review? It takes just 30 seconds and helps other customers discover us!`,
      `We loved having you! 💚 If you enjoyed your experience, we'd be thrilled if you could share it. Your feedback inspires our team every day!`
    ];
    setCustomMessage(templates[Math.floor(Math.random() * templates.length)]);
    setIsGeneratingAI(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-2.5 py-1 bg-[#82E9A8] border-2 border-[#005446] rounded-full text-xs font-bold text-[#005446] flex items-center gap-1"><PlayCircle className="w-3 h-3" />Active</span>;
      case 'paused':
        return <span className="px-2.5 py-1 bg-[#FEFF9F] border-2 border-[#005446] rounded-full text-xs font-bold text-[#005446] flex items-center gap-1"><PauseCircle className="w-3 h-3" />Paused</span>;
      case 'completed':
        return <span className="px-2.5 py-1 bg-[#A1EEF3] border-2 border-[#005446] rounded-full text-xs font-bold text-[#005446] flex items-center gap-1"><CheckCircle className="w-3 h-3" />Completed</span>;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'SMS': return <MessageSquare className="w-5 h-5" />;
      case 'Email': return <Mail className="w-5 h-5" />;
      case 'QR Code': return <QrCode className="w-5 h-5" />;
      case 'Widget': return <Globe className="w-5 h-5" />;
      default: return <Send className="w-5 h-5" />;
    }
  };

  const totalSent = campaigns.reduce((sum, c) => sum + c.sent, 0);
  const totalResponses = campaigns.reduce((sum, c) => sum + c.responses, 0);
  const avgRate = campaigns.length > 0 ? (campaigns.reduce((sum, c) => sum + c.rate, 0) / campaigns.length).toFixed(1) : '0';
  const activeCampaigns = campaigns.filter(c => c.status === 'active').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Campaigns</h1>
          <p className="text-[#005446]/60 text-sm">Create and manage review collection campaigns.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Campaign
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Sent', value: totalSent.toLocaleString(), icon: Send, color: '#82E9A8' },
          { label: 'Responses', value: totalResponses.toLocaleString(), icon: Users, color: '#FBCFE0' },
          { label: 'Avg Rate', value: `${avgRate}%`, icon: Zap, color: '#FEFF9F' },
          { label: 'Active', value: activeCampaigns.toString(), icon: PlayCircle, color: '#A1EEF3' },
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

      <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[4px_4px_0px_#005446] overflow-hidden">
        <div className="px-6 py-4 border-b-2 border-[#005446] flex items-center justify-between">
          <h2 className="text-[#005446] font-black text-lg uppercase">All Campaigns ({campaigns.length})</h2>
        </div>
        
        <div className="divide-y divide-[#005446]/10">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="p-6 hover:bg-[#82E9A8]/5 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center flex-shrink-0 ${
                    campaign.type === 'SMS' ? 'bg-[#82E9A8]' : campaign.type === 'Email' ? 'bg-[#FBCFE0]' : campaign.type === 'QR Code' ? 'bg-[#FEFF9F]' : 'bg-[#A1EEF3]'
                  }`}>
                    {getTypeIcon(campaign.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-[#005446] font-black text-lg">{campaign.name}</h3>
                      {getStatusBadge(campaign.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#005446]/60">
                      <span className="flex items-center gap-1"><Target className="w-3 h-3" />{campaign.trigger || campaign.type}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{campaign.lastSent}</span>
                    </div>
                    {campaign.message && (
                      <p className="mt-2 text-sm text-[#005446]/70 bg-[#005446]/5 px-3 py-2 rounded-lg max-w-md truncate">
                        &ldquo;{campaign.message}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden md:block">
                    <div className="flex items-center gap-4 mb-1">
                      <div>
                        <p className="text-[#005446] font-black text-lg">{campaign.sent.toLocaleString()}</p>
                        <p className="text-[#005446]/50 text-xs">Sent</p>
                      </div>
                      <div>
                        <p className="text-[#005446] font-black text-lg">{campaign.responses.toLocaleString()}</p>
                        <p className="text-[#005446]/50 text-xs">Responses</p>
                      </div>
                      <div>
                        <p className="text-[#82E9A8] font-black text-lg">{campaign.rate}%</p>
                        <p className="text-[#005446]/50 text-xs">Rate</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {campaign.status !== 'completed' && (
                      <button 
                        onClick={() => toggleCampaignStatus(campaign.id)}
                        className={`w-9 h-9 rounded-lg border-2 border-[#005446] flex items-center justify-center transition-colors ${
                          campaign.status === 'active' ? 'bg-[#FEFF9F] hover:bg-[#FEFF9F]/70' : 'bg-[#82E9A8] hover:bg-[#82E9A8]/70'
                        }`}
                        title={campaign.status === 'active' ? 'Pause campaign' : 'Resume campaign'}
                      >
                        {campaign.status === 'active' ? <PauseCircle className="w-4 h-4 text-[#005446]" /> : <PlayCircle className="w-4 h-4 text-[#005446]" />}
                      </button>
                    )}
                    <button 
                      onClick={() => deleteCampaign(campaign.id)}
                      className="w-9 h-9 rounded-lg border-2 border-[#005446] bg-[#FBCFE0] hover:bg-[#FBCFE0]/70 flex items-center justify-center transition-colors"
                      title="Delete campaign"
                    >
                      <Trash2 className="w-4 h-4 text-[#005446]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {campaigns.length === 0 && (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-[#82E9A8] border-2 border-[#005446] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-[#005446]" />
              </div>
              <h3 className="text-[#005446] font-black text-xl mb-2">No campaigns yet</h3>
              <p className="text-[#005446]/60 text-sm mb-4">Create your first campaign to start collecting reviews.</p>
              <button
                onClick={() => setShowModal(true)}
                className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446]"
              >
                Create Campaign
              </button>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between p-6 border-b-2 border-[#005446]">
              <div>
                <h2 className="text-[#005446] font-black text-xl uppercase">Create Campaign</h2>
                <p className="text-[#005446]/60 text-sm">Step {modalStep} of 3</p>
              </div>
              <button onClick={resetModal} className="text-[#005446]/60 hover:text-[#005446]">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-2 mb-6">
                {[1, 2, 3].map((step) => (
                  <div 
                    key={step}
                    className={`flex-1 h-2 rounded-full ${step <= modalStep ? 'bg-[#82E9A8]' : 'bg-[#005446]/10'}`}
                  />
                ))}
              </div>

              {modalStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-3">
                      Choose Collection Method
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {collectionMethods.map((method) => (
                        <button
                          key={method.label}
                          onClick={() => setSelectedMethod(method.label)}
                          className={`flex items-center gap-4 p-4 border-2 border-[#005446] rounded-xl transition-all text-left ${
                            selectedMethod === method.label 
                              ? 'bg-[#82E9A8] shadow-[3px_3px_0px_#005446]' 
                              : 'bg-white hover:bg-[#82E9A8]/20'
                          }`}
                        >
                          <div 
                            className="w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: method.color }}
                          >
                            <method.icon className="w-6 h-6 text-[#005446]" />
                          </div>
                          <div>
                            <p className="text-[#005446] font-black text-lg">{method.label}</p>
                            <p className="text-[#005446]/60 text-sm">{method.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {modalStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                      Campaign Name
                    </label>
                    <input
                      type="text"
                      value={campaignName}
                      onChange={(e) => setCampaignName(e.target.value)}
                      className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                      placeholder="e.g., Post-Purchase Follow Up"
                    />
                  </div>

                  <div>
                    <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-3">
                      When to Send
                    </label>
                    <div className="space-y-2">
                      {triggers.map((trigger) => (
                        <button
                          key={trigger.value}
                          onClick={() => setSelectedTrigger(trigger.value)}
                          className={`w-full flex items-center gap-4 p-4 border-2 border-[#005446] rounded-xl transition-all text-left ${
                            selectedTrigger === trigger.value 
                              ? 'bg-[#82E9A8] shadow-[2px_2px_0px_#005446]' 
                              : 'bg-white hover:bg-[#82E9A8]/20'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full border-2 border-[#005446] flex items-center justify-center ${
                            selectedTrigger === trigger.value ? 'bg-[#005446]' : 'bg-white'
                          }`}>
                            {selectedTrigger === trigger.value && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                          <div>
                            <p className="text-[#005446] font-bold">{trigger.label}</p>
                            <p className="text-[#005446]/60 text-sm">{trigger.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {modalStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-[#005446] font-bold text-sm uppercase tracking-wider">
                        Message Content
                      </label>
                      <button
                        onClick={generateAIMessage}
                        disabled={isGeneratingAI}
                        className="flex items-center gap-2 px-3 py-1.5 bg-[#FEFF9F] border-2 border-[#005446] rounded-lg text-[#005446] font-bold text-sm hover:bg-[#FEFF9F]/70 transition-colors disabled:opacity-50"
                      >
                        <Sparkles className={`w-4 h-4 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                        {isGeneratingAI ? 'Generating...' : 'AI Generate'}
                      </button>
                    </div>
                    <textarea
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium resize-none focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                      placeholder="Write your review request message..."
                    />
                    <p className="text-[#005446]/50 text-xs mt-2">Use {'{name}'} to personalize with customer name</p>
                  </div>

                  <div>
                    <p className="text-[#005446] font-bold text-sm uppercase tracking-wider mb-3">Quick Templates</p>
                    <div className="grid grid-cols-2 gap-2">
                      {messageTemplates.map((template) => (
                        <button
                          key={template.name}
                          onClick={() => setCustomMessage(template.message)}
                          className="p-3 bg-white border-2 border-[#005446] rounded-xl text-left hover:bg-[#82E9A8]/20 transition-colors"
                        >
                          <p className="text-[#005446] font-bold text-sm">{template.name}</p>
                          <p className="text-[#005446]/50 text-xs truncate">{template.message.slice(0, 40)}...</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#82E9A8]/20 border-2 border-dashed border-[#005446] rounded-xl p-4">
                    <p className="text-[#005446] font-bold text-sm mb-2">Preview</p>
                    <div className="bg-white border-2 border-[#005446] rounded-xl p-4">
                      <p className="text-[#005446] text-sm">{customMessage || 'Your message will appear here...'}</p>
                      <div className="mt-3 pt-3 border-t border-[#005446]/10">
                        <p className="text-[#005446] font-bold text-xs">→ Leave a Review</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-8 pt-6 border-t-2 border-[#005446]/10">
                <button 
                  onClick={() => modalStep > 1 ? setModalStep(modalStep - 1) : resetModal()}
                  className="flex items-center gap-2 px-4 py-2 text-[#005446] font-bold hover:bg-[#005446]/5 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {modalStep > 1 ? 'Back' : 'Cancel'}
                </button>
                
                {modalStep < 3 ? (
                  <button 
                    onClick={() => setModalStep(modalStep + 1)}
                    disabled={modalStep === 1 && !selectedMethod}
                    className="flex items-center gap-2 px-6 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button 
                    onClick={handleCreateCampaign}
                    className="flex items-center gap-2 px-6 py-3 bg-[#82E9A8] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Create Campaign
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}