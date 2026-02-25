import React from 'react';
import { 
  MessageSquare, 
  Sparkles, 
  Globe, 
  BarChart3, 
  Users, 
  Zap,
  Send,
  QrCode,
  Mic,
  Brain,
  Target,
  Shield
} from 'lucide-react';

const features = [
  {
    icon: Send,
    title: 'Omnichannel Collection',
    description: 'Collect reviews via SMS, email, WhatsApp, QR codes, NFC cards, and embeddable widgets. Reach customers wherever they are.',
    color: '#82E9A8',
  },
  {
    icon: Brain,
    title: 'AI Review Generation',
    description: 'Turn quick ratings into SEO-optimized reviews. GPT-4 generates authentic, platform-specific content in seconds.',
    color: '#FEFF9F',
  },
  {
    icon: Globe,
    title: '20+ Platform Publishing',
    description: 'Publish to Google, Yelp, TripAdvisor, Facebook, Trustpilot, G2, and more from one unified dashboard.',
    color: '#A1EEF3',
  },
  {
    icon: Sparkles,
    title: 'AI Response Management',
    description: 'Auto-generate personalized responses matching your brand voice. One-click publish with tone customization.',
    color: '#FBCFE0',
  },
  {
    icon: Target,
    title: 'Competitor Intelligence',
    description: 'Monitor competitor reviews, compare sentiment, and get alerts when they receive negative feedback.',
    color: '#FFB347',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Topic extraction, sentiment analysis, revenue attribution, and custom reports with scheduled exports.',
    color: '#82E9A8',
  },
];

const collectionMethods = [
  { icon: Send, label: 'SMS', color: '#82E9A8' },
  { icon: MessageSquare, label: 'Email', color: '#FBCFE0' },
  { icon: Globe, label: 'WhatsApp', color: '#A1EEF3' },
  { icon: QrCode, label: 'QR Code', color: '#FEFF9F' },
  { icon: Mic, label: 'Voice', color: '#FFB347' },
  { icon: Users, label: 'Widget', color: '#82E9A8' },
];

const IntroGrid = () => {
  return (
    <section id="features" className="w-full bg-[#F8F7F3] py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#A1EEF3] border-2 border-[#005446] rounded-full px-4 py-2 shadow-[2px_2px_0px_#005446] mb-6">
            <Zap className="w-4 h-4 text-[#005446]" />
            <span className="text-[#005446] font-bold text-sm uppercase tracking-wider">Powerful Features</span>
          </div>
          
          <h2 className="text-[#005446] font-black text-[clamp(32px,6vw,64px)] leading-[0.9] tracking-tighter uppercase mb-6">
            Everything You Need
            <br />
            To Dominate Reviews
          </h2>
          
          <p className="text-[#005446]/70 text-lg md:text-xl max-w-2xl mx-auto">
            The most comprehensive review management platform on the market. 
            Features that make competitors look like toys.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446] hover:shadow-[6px_6px_0px_#005446] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all group"
            >
              <div 
                className="w-14 h-14 rounded-2xl border-2 border-[#005446] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: feature.color }}
              >
                <feature.icon className="w-7 h-7 text-[#005446]" />
              </div>
              <h3 className="text-[#005446] font-black text-xl uppercase tracking-tight mb-3">
                {feature.title}
              </h3>
              <p className="text-[#005446]/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-[32px] p-8 md:p-12 shadow-[6px_6px_0px_#005446]">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[#005446] font-black text-[clamp(28px,4vw,48px)] leading-[0.9] tracking-tighter uppercase mb-6">
                Collect Reviews
                <br />
                Every Way Possible
              </h3>
              <p className="text-[#005446]/80 text-lg mb-8">
                From SMS to voice recordings, we support every collection method your customers prefer. 
                All feeding into our AI engine for instant review generation.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {collectionMethods.map((method, i) => (
                  <div 
                    key={i}
                    className="flex items-center gap-2 px-4 py-2 bg-[#F8F7F3] border-2 border-[#005446] rounded-full"
                  >
                    <div 
                      className="w-8 h-8 rounded-lg border-2 border-[#005446] flex items-center justify-center"
                      style={{ backgroundColor: method.color }}
                    >
                      <method.icon className="w-4 h-4 text-[#005446]" />
                    </div>
                    <span className="text-[#005446] font-bold text-sm">{method.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#FBCFE0] border-2 border-[#005446] rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-[#005446]" />
                  </div>
                  <div>
                    <p className="text-[#005446] font-black text-lg">Review Request</p>
                    <p className="text-[#005446]/60 text-sm">SMS Campaign</p>
                  </div>
                </div>
                
                <div className="bg-[#005446] rounded-xl p-4 mb-4">
                  <p className="text-[#F8F7F3] text-sm">
                    Hi Sarah! Thanks for visiting Joe&apos;s Coffee ☕️ 
                    <br /><br />
                    We&apos;d love to hear about your experience. Tap below to leave a quick review:
                    <br /><br />
                    <span className="text-[#82E9A8]">reviewforge.link/joes-coffee</span>
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#005446]/60 font-bold">Sent 2 min ago</span>
                  <span className="text-[#82E9A8] font-bold">✓ Delivered</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-[#FEFF9F] border-2 border-[#005446] rounded-xl px-4 py-2 shadow-[2px_2px_0px_#005446] rotate-3">
                <p className="text-[#005446] font-bold text-sm">89% response rate!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroGrid;