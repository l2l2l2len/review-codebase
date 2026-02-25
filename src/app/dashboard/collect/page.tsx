"use client";

import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Mail,
  MessageSquare,
  Globe,
  Copy,
  Download,
  Check,
  Palette,
  Smartphone,
  Link as LinkIcon,
  Sparkles,
  Plus
} from 'lucide-react';

const collectionMethods = [
  { 
    id: 'qr',
    name: 'QR Codes', 
    description: 'Generate unlimited QR codes for print materials',
    icon: QrCode,
    color: '#FEFF9F',
    stats: { generated: 12, scans: 445, conversions: 298 }
  },
  { 
    id: 'sms',
    name: 'SMS Campaigns', 
    description: 'Text message review requests after visits',
    icon: Smartphone,
    color: '#82E9A8',
    stats: { sent: 1247, responses: 892, rate: '71.5%' }
  },
  { 
    id: 'email',
    name: 'Email Sequences', 
    description: 'Automated email follow-ups for reviews',
    icon: Mail,
    color: '#FBCFE0',
    stats: { sent: 534, responses: 312, rate: '58.4%' }
  },
  { 
    id: 'widget',
    name: 'Website Widget', 
    description: 'Embed review collection on your website',
    icon: Globe,
    color: '#A1EEF3',
    stats: { views: 2340, clicks: 456, submissions: 234 }
  },
];

const qrColors = [
  { name: 'Dark Green', value: '#005446' },
  { name: 'Black', value: '#000000' },
  { name: 'Navy', value: '#1a365d' },
  { name: 'Purple', value: '#7c3aed' },
];

export default function CollectPage() {
  const [activeMethod, setActiveMethod] = useState('qr');
  const [qrUrl, setQrUrl] = useState('https://reviewforge.co/r/joes-coffee');
  const [copied, setCopied] = useState(false);
  const [qrColor, setQrColor] = useState('#005446');
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    const generateQR = async () => {
      const size = 200;
      const encodedUrl = encodeURIComponent(qrUrl);
      const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedUrl}&color=${qrColor.replace('#', '')}&bgcolor=FFFFFF`;
      setQrDataUrl(apiUrl);
    };
    
    generateQR();
  }, [qrUrl, qrColor]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async (format: 'png' | 'svg') => {
    const size = 400;
    const encodedUrl = encodeURIComponent(qrUrl);
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedUrl}&color=${qrColor.replace('#', '')}&bgcolor=FFFFFF&format=${format}`;
    
    const link = document.createElement('a');
    link.href = apiUrl;
    link.download = `qr-code.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Collect Reviews</h1>
          <p className="text-[#005446]/60 text-sm">Set up multiple channels to collect reviews from customers.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {collectionMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => setActiveMethod(method.id)}
            className={`text-left bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-5 transition-all ${
              activeMethod === method.id 
                ? 'shadow-[4px_4px_0px_#005446] -translate-x-[2px] -translate-y-[2px]' 
                : 'shadow-[2px_2px_0px_#005446] hover:shadow-[3px_3px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px]'
            }`}
            aria-pressed={activeMethod === method.id}
          >
            <div 
              className="w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center mb-3"
              style={{ backgroundColor: method.color }}
            >
              <method.icon className="w-6 h-6 text-[#005446]" />
            </div>
            <h3 className="text-[#005446] font-black text-lg mb-1">{method.name}</h3>
            <p className="text-[#005446]/60 text-sm">{method.description}</p>
          </button>
        ))}
      </div>

      {activeMethod === 'qr' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h2 className="text-[#005446] font-black text-lg uppercase mb-6">Generate QR Code</h2>
            
            <div className="flex justify-center mb-6">
              <div className="bg-white border-2 border-[#005446] rounded-2xl p-6 shadow-[3px_3px_0px_#005446]">
                {qrDataUrl ? (
                  <img 
                    src={qrDataUrl} 
                    alt="QR Code for review collection"
                    className="w-48 h-48 rounded-xl"
                    width={192}
                    height={192}
                  />
                ) : (
                  <div className="w-48 h-48 bg-[#005446]/10 rounded-xl flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-[#005446]/40" />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="qr-url" className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Review Link
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#005446]/60" />
                    <input
                      id="qr-url"
                      type="text"
                      value={qrUrl}
                      onChange={(e) => setQrUrl(e.target.value)}
                      className="w-full px-4 py-3 pl-10 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                    />
                  </div>
                  <button 
                    onClick={() => handleCopy(qrUrl)}
                    className="px-4 py-3 bg-[#82E9A8] border-2 border-[#005446] rounded-xl hover:bg-[#82E9A8]/80 transition-colors"
                    aria-label={copied ? 'Copied' : 'Copy link'}
                  >
                    {copied ? <Check className="w-5 h-5 text-[#005446]" /> : <Copy className="w-5 h-5 text-[#005446]" />}
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => handleDownload('png')}
                  className="flex-1 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download PNG
                </button>
                <button 
                  onClick={() => handleDownload('svg')}
                  className="flex-1 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl hover:bg-[#005446]/5 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download SVG
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
              <h3 className="text-[#005446] font-black text-lg uppercase mb-4">QR Code Stats</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
                  <p className="text-[#005446] font-black text-2xl">12</p>
                  <p className="text-[#005446]/60 text-xs font-bold uppercase">Generated</p>
                </div>
                <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
                  <p className="text-[#005446] font-black text-2xl">445</p>
                  <p className="text-[#005446]/60 text-xs font-bold uppercase">Scans</p>
                </div>
                <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
                  <p className="text-[#005446] font-black text-2xl">67%</p>
                  <p className="text-[#005446]/60 text-xs font-bold uppercase">Conversion</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-5 h-5 text-[#005446]" />
                <h3 className="text-[#005446] font-black text-lg uppercase">Customize</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#005446] font-bold text-sm mb-2">QR Color</label>
                  <div className="flex gap-2">
                    {qrColors.map((color) => (
                      <button 
                        key={color.value}
                        onClick={() => setQrColor(color.value)}
                        className={`w-10 h-10 rounded-lg border-2 transition-all ${
                          qrColor === color.value 
                            ? 'border-[#82E9A8] ring-2 ring-[#82E9A8] ring-offset-2' 
                            : 'border-[#005446]'
                        }`}
                        style={{ backgroundColor: color.value }}
                        aria-label={color.name}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[#005446] font-bold text-sm mb-2">Add Logo</label>
                  <button className="w-full py-3 bg-white border-2 border-dashed border-[#005446] rounded-xl text-[#005446]/60 font-bold text-sm hover:bg-[#82E9A8]/10 hover:border-[#82E9A8] transition-colors">
                    Click to upload logo
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-[#A1EEF3]/30 border-2 border-dashed border-[#005446] rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#A1EEF3] border-2 border-[#005446] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-[#005446]" />
                </div>
                <div>
                  <h4 className="text-[#005446] font-bold mb-1">Pro Tip</h4>
                  <p className="text-[#005446]/70 text-sm">
                    Print QR codes on table tents, receipts, or business cards. Customers are 3x more likely to leave a review when prompted in person!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMethod === 'widget' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-[#005446]" />
              <h2 className="text-[#005446] font-black text-lg uppercase">Embed Code</h2>
            </div>
            
            <div className="bg-[#005446] rounded-xl p-4 mb-4 overflow-x-auto">
              <code className="text-[#82E9A8] text-sm font-mono whitespace-pre">
{`<script src="https://reviewforge.co/widget.js"></script>
<div id="reviewforge-widget" 
     data-business="joes-coffee"
     data-theme="light">
</div>`}
              </code>
            </div>

            <button 
              onClick={() => handleCopy(`<script src="https://reviewforge.co/widget.js"></script>\n<div id="reviewforge-widget" data-business="joes-coffee" data-theme="light"></div>`)}
              className="w-full py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>

            <div className="mt-6 space-y-3">
              <h4 className="text-[#005446] font-bold text-sm">Widget Stats</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white border-2 border-[#005446] rounded-xl p-3 text-center">
                  <p className="text-[#005446] font-black text-xl">2,340</p>
                  <p className="text-[#005446]/60 text-xs font-bold">Views</p>
                </div>
                <div className="bg-white border-2 border-[#005446] rounded-xl p-3 text-center">
                  <p className="text-[#005446] font-black text-xl">456</p>
                  <p className="text-[#005446]/60 text-xs font-bold">Clicks</p>
                </div>
                <div className="bg-white border-2 border-[#005446] rounded-xl p-3 text-center">
                  <p className="text-[#005446] font-black text-xl">234</p>
                  <p className="text-[#005446]/60 text-xs font-bold">Reviews</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h3 className="text-[#005446] font-black text-lg uppercase mb-4">Widget Preview</h3>
            <div className="bg-white border-2 border-[#005446] rounded-xl p-6">
              <div className="text-center mb-4">
                <h4 className="text-[#005446] font-black text-lg">How was your experience?</h4>
                <p className="text-[#005446]/60 text-sm">We&apos;d love to hear from you!</p>
              </div>
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    className="w-10 h-10 bg-[#FEFF9F] border-2 border-[#005446] rounded-lg flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label={`Rate ${star} stars`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
              <button className="w-full py-2 bg-[#82E9A8] text-[#005446] font-bold border-2 border-[#005446] rounded-lg hover:bg-[#82E9A8]/80 transition-colors">
                Leave Review
              </button>
            </div>
          </div>
        </div>
      )}

      {(activeMethod === 'sms' || activeMethod === 'email') && (
        <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-8 shadow-[4px_4px_0px_#005446]">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <div className="w-16 h-16 bg-[#FEFF9F] border-2 border-[#005446] rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-4">
                {activeMethod === 'sms' ? <Smartphone className="w-8 h-8 text-[#005446]" /> : <Mail className="w-8 h-8 text-[#005446]" />}
              </div>
              <h3 className="text-[#005446] font-black text-xl uppercase mb-2">
                {activeMethod === 'sms' ? 'SMS Campaigns' : 'Email Sequences'}
              </h3>
              <p className="text-[#005446]/70 text-sm mb-6 max-w-md">
                Create automated {activeMethod === 'sms' ? 'text message' : 'email'} campaigns to request reviews from your customers after their visit.
              </p>
              <a 
                href="/dashboard/campaigns"
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:shadow-[5px_5px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all"
              >
                <Plus className="w-5 h-5" />
                Create Campaign
              </a>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
                <p className="text-[#005446] font-black text-2xl">
                  {activeMethod === 'sms' ? '1,247' : '534'}
                </p>
                <p className="text-[#005446]/60 text-xs font-bold uppercase">Sent</p>
              </div>
              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
                <p className="text-[#005446] font-black text-2xl">
                  {activeMethod === 'sms' ? '892' : '312'}
                </p>
                <p className="text-[#005446]/60 text-xs font-bold uppercase">Responses</p>
              </div>
              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
                <p className="text-[#005446] font-black text-2xl">
                  {activeMethod === 'sms' ? '71.5%' : '58.4%'}
                </p>
                <p className="text-[#005446]/60 text-xs font-bold uppercase">Rate</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
