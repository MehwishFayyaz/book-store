export default function Page() {
  return (
    <div className="min-h-screen bg-black text-yellow-500 relative overflow-hidden">
      {/* Animated Golden Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900 via-black to-yellow-800 animate-pulse opacity-90" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-10 py-20">
        
        {/* Hero Title with Neon Glow */}
        <h1 className="text-7xl font-extrabold text-yellow-400 drop-shadow-[0_0_40px_gold] tracking-widest animate-pulse">
          Al-Haseeb Book Store
        </h1>

        {/* Tagline */}
        <p className="mt-8 max-w-4xl text-2xl text-yellow-100 leading-relaxed font-medium drop-shadow-[0_0_20px_gold]">
          Where <span className="text-yellow-400 font-bold">royalty meets knowledge</span>.  
          Step into a world of shining wisdom, golden traditions, and timeless stories.
        </p>

        {/* Divider with Glow */}
        <div className="w-56 h-1 bg-yellow-400 my-12 rounded-full shadow-[0_0_30px_gold]" />

        {/* Owner */}
        <p className="text-2xl font-semibold text-yellow-300 italic drop-shadow-[0_0_15px_gold]">
          Owned by <span className="text-yellow-400">Haseeb Otthi</span>
        </p>

        {/* Contact VIP Section */}
        <div className="mt-14 flex flex-col gap-8 text-lg">
          <div className="flex items-center gap-4 bg-yellow-900/40 px-10 py-5 rounded-full shadow-[0_0_35px_gold] hover:shadow-[0_0_50px_gold] transition text-xl font-medium border border-yellow-400/50">
            {/* Phone Neon Icon */}
            <svg
              className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_20px_gold]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6.62 10.79a15.91 15.91 0 006.59 6.59l2.2-2.2a1 
                1 0 011.11-.21c1.2.48 2.53.74 
                3.91.74a1 1 0 011 1V20a1 1 0 
                01-1 1C10.07 21 3 13.93 3 
                5a1 1 0 011-1h3.5a1 1 0 011 
                1c0 1.38.26 2.71.74 
                3.91a1 1 0 01-.21 1.11l-2.2 2.2z" />
            </svg>
            <span className="text-yellow-100">+92 300 1234567</span>
          </div>

          <div className="flex items-center gap-4 bg-yellow-900/40 px-10 py-5 rounded-full shadow-[0_0_35px_gold] hover:shadow-[0_0_50px_gold] transition text-xl font-medium border border-yellow-400/50">
            {/* Email Neon Icon */}
            <svg
              className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_20px_gold]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20 4H4a2 2 0 00-2 
                2v12a2 2 0 002 2h16a2 2 0 
                002-2V6a2 2 0 00-2-2zm0 
                2v.01L12 13 4 6.01V6h16zM4 
                18V8l8 5 8-5v10H4z" />
            </svg>
            <span className="text-yellow-100">example@email.com</span>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-20 text-sm text-yellow-200 tracking-wider drop-shadow-[0_0_10px_gold]">
          © 2025 Al-Haseeb Book Store | A Royal Golden Experience
        </p>
      </div>
    </div>
  );
}