import React from 'react';

const PrivacyPolicyContent: React.FC = () => {
  return (
    <section className="flex flex-col items-center px-4 py-20 bg-[#B6EADA]">
      <div className="max-w-[800px] w-full text-center mb-16">
        <h1 className="text-[#0F5244] font-display font-black text-[clamp(48px,10vw,120px)] leading-[0.85] uppercase tracking-tighter mb-8">
          Our Privacy Policy
        </h1>
        <h2 className="text-[#0F5244] font-display font-bold text-[clamp(24px,4vw,48px)] leading-[0.85] uppercase tracking-tighter">
          Updated: June 2025
        </h2>
      </div>

      <div className="max-w-[800px] w-full bg-[#FDFBF3] border-2 border-[#0F5244] rounded-[30px] p-10 md:p-16 shadow-brutalist">
        <h2 className="text-[#0F5244] font-display font-bold text-2xl md:text-3xl text-center mb-12 leading-tight">
          We&rsquo;re mums too — we get it. <br /><br />
          You&rsquo;re trusting us with your information, and that&rsquo;s a big deal. This Privacy Policy explains what we collect, why we collect it, and how we keep it safe across our website, waitlist, and the Maggie app.
        </h2>

        <div className="text-[#0F5244] font-body text-[18px] leading-[1.6]">
          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">1. Who We Are</strong>
            </p>
            <p>
              We&rsquo;re Maggie, a free app made by mums, for mums, helping you find local parks, playgrounds and community activities. Our website is maggie-app.com and our app is available via iOS/Android (coming soon!).
            </p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">2. What We Collect</strong>
            </p>
            <p className="mb-4">
              We only collect what we need to make Maggie useful for you:
            </p>
            
            <p className="mb-2 font-bold">On the Website &amp; Waitlist:</p>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              <li className="pl-2">
                <strong className="font-bold">Your name and email address</strong> (if you sign up)
              </li>
              <li className="pl-2">
                <strong className="font-bold">Device info and usage data</strong> (like most websites, we use analytics to understand how people use the site)
              </li>
            </ul>

            <p className="mb-2 font-bold">In the Maggie App (once live):</p>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              <li className="pl-2">
                <strong className="font-bold">Your name, email and location (whilst using the app)</strong>
              </li>
              <li className="pl-2">
                <strong className="font-bold">App usage data</strong> (to improve the experience)
              </li>
              <li className="pl-2">
                <strong className="font-bold">Optional submissions</strong> (if you suggest an activity or leave feedback)
              </li>
            </ul>
            <p>
              We do <strong className="font-bold">not</strong> collect any sensitive information like health data or financial info.
            </p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">3. How We Use Your Info</strong>
            </p>
            <p className="mb-4">We use your info to:</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
              <li className="pl-2">Help you find activities near you</li>
              <li className="pl-2">Personalise your experience</li>
              <li className="pl-2">Let you know when Maggie launches new things in your area</li>
              <li className="pl-2">Improve the app and fix bugs</li>
              <li className="pl-2">Send occasional updates (only if you&rsquo;ve said yes)</li>
            </ul>
            <p>We do <strong className="font-bold">not</strong> sell your data. Ever.</p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">4. Cookies and Tracking</strong>
            </p>
            <p>
              Like most websites, we use cookies and analytics tools (like Google Analytics) to see what pages are popular and how people find us. You can turn cookies off in your browser settings any time.
            </p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">5. Sharing Your Data</strong>
            </p>
            <p className="mb-4">We only share your data when:</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
              <li className="pl-2">It&rsquo;s required to run the service (e.g. with our email provider or developers)</li>
              <li className="pl-2">It&rsquo;s required by law</li>
            </ul>
            <p>We don&rsquo;t share your personal info with advertisers or unrelated third parties.</p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">6. Keeping Your Info Safe</strong>
            </p>
            <p>
              We store your data securely and follow industry best practices to protect it. If there&rsquo;s ever a data breach, we&rsquo;ll let you know.
            </p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">7. Your Rights</strong>
            </p>
            <p className="mb-4">You can:</p>
            <ul className="list-disc pl-5 mb-4 space-y-2">
              <li className="pl-2">Ask us what info we have on you</li>
              <li className="pl-2">Ask us to delete your data</li>
              <li className="pl-2">Opt out of emails at any time</li>
            </ul>
            <p>
              Just email us at <a href="mailto:support@maggie-app.com" className="font-bold underline">support@maggie-app.com</a> and we&rsquo;ll help.
            </p>
          </div>

          <div className="mb-10">
            <p className="mb-4">
              <strong className="font-bold">8. Changes to This Policy</strong>
            </p>
            <p>
              We might update this privacy policy if things change. We&rsquo;ll post updates on this page and let users know if it&rsquo;s a big change.
            </p>
          </div>

          <div className="mb-0">
            <p className="mb-4">
              <strong className="font-bold">9. Contact Us</strong>
            </p>
            <p className="mb-4">Got a question? You can reach us at:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li className="pl-2">
                <strong className="font-bold">Email:</strong> <a href="mailto:hello@maggie-app.com" className="underline">hello@maggie-app.com</a>;
              </li>
              <li className="pl-2">
                Or via our <a href="/contact" className="underline font-bold">contact form</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[800px] w-full text-center mt-16 px-4">
        <h2 className="text-[#0F5244] font-display font-bold text-2xl md:text-3xl leading-tight">
          Thanks for stopping by. We know the mental load is real, and we&rsquo;re so glad you&rsquo;re here.
        </h2>
      </div>
    </section>
  );
};

export default PrivacyPolicyContent;