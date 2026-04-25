import React, { useState } from 'react';
import { ChevronDown, Heart, Share2, AlertCircle } from 'lucide-react';

export default function App() {
    const [hoveredButton, setHoveredButton] = useState(null);

    // Avatar component for trusted families section
    const AvatarStack = () => (
        <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex -space-x-3">
                {[
                    'bg-blue-500',
                    'bg-pink-500',
                    'bg-yellow-500',
                    'bg-green-500',
                    'bg-purple-500'
                ].map((color, i) => (
                    <div
                        key={i}
                        className={`w-8 h-8 ${color} rounded-full border-2 border-white shadow-md flex items-center justify-center`}
                    >
                        <span className="text-white text-xs font-bold">
                            {String.fromCharCode(65 + i)}
                        </span>
                    </div>
                ))}
            </div>
            <span className="text-xs text-gray-400 ml-2">+3</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#fbfcf7] px-4 md:px-8 py-4 md:py-6">
            <div
                className="
      max-w-[1280px] mx-auto
      min-h-[calc(100vh-32px)]
      bg-[#f1f6e8]
      rounded-[32px]
      md:rounded-[40px]
      border border-[#dfe7d0]
      shadow-[0_2px_12px_rgba(52,72,35,.03)]
      overflow-hidden
      relative
      text-zinc-900
      font-sans
    "
            >



                <div
                    className="absolute inset-0 opacity-[0.025] pointer-events-none
      [background-image:radial-gradient(#5d7c45_1px,transparent_1px)]
      [background-size:24px_24px]"
                />


                {/* Navigation Header */}
                <header className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-lime-400 to-lime-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-black text-lg">O</span>
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-lime-600 to-lime-700 bg-clip-text text-transparent">
                            Olive
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
                        <div className="flex items-center gap-1 cursor-pointer hover:text-lime-700 transition">
                            Solutions
                            <ChevronDown size={16} />
                        </div>
                        <div className="flex items-center gap-1 cursor-pointer hover:text-lime-700 transition">
                            Features
                            <ChevronDown size={16} />
                        </div>
                        <span className="cursor-pointer hover:text-lime-700 transition">Pricing</span>
                        <div className="flex items-center gap-1 cursor-pointer hover:text-lime-700 transition">
                            Blog
                            <ChevronDown size={16} />
                        </div>
                        <span className="cursor-pointer hover:text-lime-700 transition">Restaurants</span>
                        <div className="flex items-center gap-1 cursor-pointer hover:text-lime-700 transition">
                            Food
                            <ChevronDown size={16} />
                        </div>
                    </nav>

                    {/* Right Section */}
                    <div className="flex items-center gap-4">
                        <span className="hidden md:inline text-sm cursor-pointer hover:text-lime-700 transition">
                            Sign in
                        </span>
                        <button
                            onMouseEnter={() => setHoveredButton('getOlive')}
                            onMouseLeave={() => setHoveredButton(null)}
                            className="bg-lime-900 hover:bg-lime-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                            Get Olive +
                        </button>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="px-4 md:px-8 pt-8 md:pt-16 pb-12 md:pb-20">
                    <div className="max-w-6xl mx-auto">
                        {/* Trust Badge with Avatars */}
                        <div className="flex flex-col items-center justify-center mb-8">
                            <AvatarStack />
                            <p className="text-xs md:text-sm text-gray-500 font-medium tracking-wide">
                                Trusted by thousands of healthy families
                            </p>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight md:leading-tight tracking-tight max-w-4xl mx-auto text-center mb-6">
                            The Safest Way to Shop for Groceries
                        </h1>

                        {/* Subheading */}
                        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto text-center mb-8 leading-relaxed">
                            Use the Olive Food Scanner App to instantly eliminate
                            <br className="hidden md:block" />
                            harmful ingredients from your family's diet and get
                            <br className="hidden md:block" />
                            Expert-Backed Food Insights
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4 mb-12 md:mb-16">
                            <button
                                onMouseEnter={() => setHoveredButton('ios')}
                                onMouseLeave={() => setHoveredButton(null)}
                                className="w-full sm:w-auto bg-lime-900 hover:bg-lime-800 text-white font-semibold px-6 md:px-7 py-3 md:py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 text-sm md:text-base"
                            >
                                <button className="bg-lime-900 text-white ... flex items-center gap-2">
                                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                        <path d="M16.37 12.77c.02 2.17 1.9 2.89 1.92 2.9-.02.05-.3 1.03-.98 2.03-.59.87-1.2 1.73-2.17 1.75-.95.02-1.26-.56-2.35-.56-1.09 0-1.44.54-2.33.58-.94.03-1.65-.94-2.25-1.8-1.22-1.77-2.15-5-.9-7.17.62-1.08 1.74-1.76 2.95-1.78.92-.02 1.79.62 2.35.62.56 0 1.61-.77 2.71-.66.46.02 1.74.19 2.56 1.39-.07.04-1.52.88-1.51 2.7zM14.6 5.62c.49-.6.82-1.43.73-2.26-.71.03-1.57.47-2.08 1.06-.46.53-.86 1.38-.75 2.2.79.06 1.61-.4 2.1-1z" />
                                    </svg>

                                    <span>Download for iOS</span>
                                </button>
                            </button>

                        </div>

                        {/* Phone Mockup Container */}
                        {/* PHONE MOCKUP */}
                        <div className="relative mt-20 md:mt-24 flex justify-center">
                            <div className="relative">

                                {/* Floating side cards like screenshot */}
                                <div className="hidden md:block absolute -left-16 top-36 w-16 h-16 rounded-2xl bg-white/90 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,.08)] border border-zinc-100" />
                                <div className="hidden md:block absolute -left-20 top-72 w-14 h-14 rounded-2xl bg-white/80 blur-[1px] shadow-[0_18px_40px_rgba(0,0,0,.08)]" />

                                <div className="hidden md:block absolute -right-16 top-36 w-16 h-16 rounded-2xl bg-white/90 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,.08)] border border-zinc-100" />
                                <div className="hidden md:block absolute -right-20 top-72 w-14 h-14 rounded-2xl bg-white/80 blur-[1px] shadow-[0_18px_40px_rgba(0,0,0,.08)]" />

                                {/* PHONE */}
                                <div className="relative w-[332px] md:w-[390px] h-[690px] md:h-[780px] rounded-[46px] bg-[#fafaf8] border-[8px] border-[#d8d7d1] shadow-[0_45px_90px_rgba(0,0,0,.12)] overflow-hidden">

                                    {/* notch */}
                                    <div className="absolute z-20 top-4 left-1/2 -translate-x-1/2 w-[112px] h-[30px] rounded-full bg-black" />

                                    {/* screen */}
                                    <div className="pt-16 px-5 md:px-6">

                                        {/* PRODUCT HERO IMAGE */}
                                        <div className="relative h-[240px] rounded-[30px] border border-zinc-100 bg-gradient-to-b from-[#ece8df] to-[#fafaf6] flex items-center justify-center overflow-hidden">

                                            {/* floating mini products */}
                                            <div className="absolute left-6 bottom-7 w-12 h-12 rounded-xl bg-white border shadow-md opacity-90" />
                                            <div className="absolute right-6 bottom-7 w-12 h-12 rounded-xl bg-white border shadow-md opacity-90" />

                                            {/* product bag/card */}
                                            <div className="w-[162px] h-[192px] bg-white rounded-[26px] border border-zinc-100 rotate-[-4deg] shadow-2xl p-3">
                                                <div className="h-24 rounded-xl bg-gradient-to-br from-[#c8af88] via-[#dbc7a5] to-[#f2eadc]" />

                                                <div className="mt-3 h-3 w-24 rounded bg-zinc-800" />
                                                <div className="mt-2 h-2 w-14 rounded bg-zinc-300" />

                                                <div className="mt-5 bg-lime-50 border border-lime-100 rounded-xl p-2">
                                                    <div className="h-2 rounded bg-lime-300 w-3/4" />
                                                    <div className="h-2 rounded bg-lime-200 w-1/2 mt-2" />
                                                </div>
                                            </div>

                                        </div>


                                        {/* CONTENT */}
                                        <div className="pt-6">

                                            <h3 className="text-left text-[22px] leading-[1.15] tracking-[-.03em] font-semibold text-zinc-900">
                                                Fig and Olive Crackers, Fig
                                                <br />
                                                and Olive
                                            </h3>

                                            {/* brand / score */}
                                            <div className="mt-4 flex items-start justify-between">

                                                <div>
                                                    <p className="text-[12px] text-zinc-500">
                                                        Lifestyle Store
                                                    </p>

                                                    <div className="mt-2 flex items-center gap-2">
                                                        <span className="text-[21px] font-semibold">
                                                            4.6
                                                        </span>

                                                        <span className="text-[13px] tracking-tight text-amber-500">
                                                            ★★★★★
                                                        </span>
                                                    </div>

                                                    <p className="text-[11px] mt-1 text-zinc-400">
                                                        Add
                                                    </p>
                                                </div>

                                                <div className="flex gap-2">
                                                    <button className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center hover:shadow-md transition">
                                                        ♡
                                                    </button>

                                                    <button className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center hover:shadow-md transition">
                                                        ↗
                                                    </button>
                                                </div>

                                            </div>


                                            {/* OLIVE SAYS CARD */}
                                            <div className="mt-6 rounded-[28px] border border-lime-100 bg-[#f4faee] p-5 shadow-sm">

                                                <div className="flex items-center gap-3 mb-4">
                                                    <div className="w-8 h-8 rounded-full bg-lime-600 text-white flex items-center justify-center text-xs font-semibold">
                                                        O
                                                    </div>

                                                    <span className="font-semibold text-[14px]">
                                                        Olive Says
                                                    </span>
                                                </div>

                                                <p className="text-[12px] leading-6 text-zinc-600 text-left">
                                                    “This product's low sugar mainly comes from fiber processed
                                                    sugars. It’s heavily refined syrup, which can impact your
                                                    body’s health when consumed regularly. Additionally, there are
                                                    several additives that aren’t ideal.”
                                                </p>

                                            </div>


                                            {/* breakdown section */}
                                            <div className="mt-5 rounded-2xl border border-zinc-100 bg-white p-4">
                                                <div className="text-left text-[13px] font-medium text-zinc-700 mb-3">
                                                    Breakdown
                                                </div>

                                                <div className="space-y-2">
                                                    <div className="h-2 rounded bg-zinc-100" />
                                                    <div className="h-2 rounded bg-zinc-100 w-5/6" />
                                                    <div className="h-2 rounded bg-zinc-100 w-3/4" />
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                    {/* inner glass ring */}
                                    <div className="pointer-events-none absolute inset-0 rounded-[46px] ring-1 ring-white/60" />
                                </div>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer Spacing */}
                <div className="h-20"></div>
            </div>
        </div>
    );
}