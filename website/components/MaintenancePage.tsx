'use client';

import React from 'react';

export default function MaintenancePage() {
  const whatsappUrl = 'https://wa.me/256704288436?text=Hi%20I%20need%20to%20complete%20the%20payment%20for%20UDAN';
  const emailUrl = 'mailto:wisetechnologies0@gmail.com?subject=UDAN%20Payment%20Completion&body=Hello%2C%0A%0AI%20need%20to%20complete%20my%20payment%20for%20UDAN.%20Please%20assist%20me.%0A%0AThank%20you';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1b2238] to-[#1b2238]/95 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* UDAN Logo/Branding */}
        <div className="mb-8">
          <div className="inline-block bg-[#63b849] rounded-full p-4 mb-4">
            <svg
              className="w-16 h-16 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">UDAN</h1>
          <p className="text-sm text-gray-300">Uganda Diaspora in Agribusiness Network</p>
        </div>

        {/* Main Message */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 mb-8 border border-white/20">
          <div className="mb-6">
            <div className="inline-block bg-[#63b849]/20 rounded-full p-3 mb-4">
              <svg
                className="w-8 h-8 text-[#63b849]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-3">
            Site Temporarily Unavailable
          </h2>

          <p className="text-gray-200 mb-4 leading-relaxed">
            We're currently performing maintenance to improve your experience.
          </p>

          <div className="bg-[#63b849]/20 border-l-4 border-[#63b849] rounded p-4 mb-6 text-left">
            <p className="text-white text-sm">
              <span className="font-semibold">Please note:</span> To regain access, you need to complete your payment. Contact us using the options below.
            </p>
          </div>

          <p className="text-gray-300 text-sm">
            We appreciate your patience and understanding.
          </p>
        </div>

        {/* Contact Buttons */}
        <div className="space-y-3">
          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-[#63b849] hover:bg-[#63b849]/90 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.171c-1.493.807-2.786 1.962-3.756 3.355C2.496 10.422 2 12.093 2 13.806c0 1.563.372 3.07 1.08 4.408L2 22l4.872-1.279c1.297.712 2.74 1.09 4.19 1.09h.004c5.516 0 10-4.485 10-10s-4.485-10-10-10z" />
            </svg>
            <span>Contact via WhatsApp</span>
          </a>

          {/* Email Button */}
          <a
            href={emailUrl}
            className="flex items-center justify-center gap-3 w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg border border-white/30 transition-all duration-200 transform hover:scale-105 active:scale-95"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span>Send Email</span>
          </a>
        </div>

        {/* Footer Info */}
        <div className="mt-8 pt-6 border-t border-white/20">
          <p className="text-gray-400 text-xs">
            For immediate assistance, please use WhatsApp to contact us.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Phone: <span className="text-gray-400">+256 704 288 436</span>
          </p>
          <p className="text-gray-500 text-xs">
            Email: <span className="text-gray-400">wisetechnologies0@gmail.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}
