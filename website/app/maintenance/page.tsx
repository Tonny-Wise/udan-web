'use client';

import Image from 'next/image';

export default function MaintenancePage() {
  const whatsappUrl = 'https://wa.me/256704288436?text=Hi%20I%20need%20to%20complete%20the%20payment%20for%20UDAN';
  const emailUrl = 'mailto:wisetechnologies0@gmail.com';

  return (
    <div className="fixed inset-0 w-screen h-screen bg-gradient-to-br from-[#1b2238] via-[#131c33] to-[#0e1a2e] flex items-center justify-center p-4 z-[9999]">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Title */}
        <div>
          <h1 className="text-5xl font-bold text-white mb-2">UDAN</h1>
          <p className="text-gray-300 text-sm">Uganda Diaspora in Agribusiness Network</p>
        </div>

        {/* Message */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-white">
            Site Temporarily Unavailable
          </h2>
          
          <p className="text-gray-200 text-lg leading-relaxed">
            We're currently down for maintenance.
          </p>

          <div className="bg-[#63b849]/20 border border-[#63b849] rounded-lg p-4">
            <p className="text-white text-sm">
              To regain access, please <span className="font-semibold">complete your payment</span>. Contact us below.
            </p>
          </div>
        </div>

        {/* Contact Buttons */}
        <div className="space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold py-4 px-6 rounded-lg transition-all duration-200"
          >
            <Image 
              src="/images/icons/whatsapp.png" 
              alt="WhatsApp" 
              width={32} 
              height={32}
              className="w-8 h-8 object-contain"
            />
            Chat with us
          </a>

          <a
            href={emailUrl}
            className="flex items-center justify-center gap-3 w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-6 rounded-lg border border-white/30 transition-all duration-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Us
          </a>
        </div>

        {/* Footer */}
        <p className="text-gray-400 text-xs pt-4">
          Once payment is complete, you'll have full access.
        </p>
      </div>
    </div>
  );
}
