export default function CostaGrowthMediaLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Hero Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm">
            Costa Growth Media
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-5xl">
            Scale Your SaaS Business With High-Intent Customer Acquisition
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-3xl leading-relaxed">
            We help SaaS and AI companies grow through Google Ads, SEO, and
            conversion-focused campaigns designed to generate qualified B2B
            leads and recurring revenue.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button className="bg-blue-600 hover:bg-blue-500 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl shadow-blue-500/20">
              Book a Free Strategy Call
            </button>

            <button className="border border-slate-700 hover:border-slate-500 transition px-8 py-4 rounded-2xl text-lg font-semibold">
              View Services
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-lg">
            <h3 className="text-4xl font-bold text-blue-400">B2B</h3>
            <p className="text-slate-400 mt-2">High-intent lead generation</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-lg">
            <h3 className="text-4xl font-bold text-blue-400">ROI</h3>
            <p className="text-slate-400 mt-2">Conversion-focused campaigns</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-lg">
            <h3 className="text-4xl font-bold text-blue-400">AI</h3>
            <p className="text-slate-400 mt-2">Modern SaaS growth strategies</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our Services
          </h2>

          <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto">
            Performance marketing solutions built for SaaS and AI companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 hover:border-blue-500/40 transition">
            <h3 className="text-2xl font-bold mb-4">Google Ads</h3>
            <p className="text-slate-400 leading-relaxed">
              High-converting paid search campaigns targeting high-intent
              customers in the US market.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 hover:border-blue-500/40 transition">
            <h3 className="text-2xl font-bold mb-4">SaaS Lead Generation</h3>
            <p className="text-slate-400 leading-relaxed">
              Lead funnels optimized for recurring revenue and scalable SaaS
              customer acquisition.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 hover:border-blue-500/40 transition">
            <h3 className="text-2xl font-bold mb-4">AI Marketing</h3>
            <p className="text-slate-400 leading-relaxed">
              Growth strategies designed for AI-powered software and automation
              companies.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 hover:border-blue-500/40 transition">
            <h3 className="text-2xl font-bold mb-4">Conversion Optimization</h3>
            <p className="text-slate-400 leading-relaxed">
              Landing pages and funnels engineered to maximize ROI and reduce
              customer acquisition costs.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 py-24 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-14">
            Why Companies Work With Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-3">Lower CAC</h3>
              <p className="text-slate-400">
                Reduce customer acquisition costs through optimized campaigns.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-3">Better Leads</h3>
              <p className="text-slate-400">
                Generate high-quality B2B leads ready to convert.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-3">Scalable Growth</h3>
              <p className="text-slate-400">
                Campaigns designed for sustainable long-term growth.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-3">Performance Focus</h3>
              <p className="text-slate-400">
                Every strategy is built around measurable ROI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Ready to Scale Your SaaS Company?
        </h2>

        <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
          Let’s build a growth strategy focused on high-intent traffic,
          qualified leads, and recurring revenue.
        </p>

        <button className="mt-10 bg-blue-600 hover:bg-blue-500 transition px-10 py-5 rounded-2xl text-xl font-semibold shadow-xl shadow-blue-500/20">
          Get Started Today
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold">Costa Growth Media</h3>
            <p className="text-slate-400 mt-2">
              Performance marketing for SaaS & AI companies.
            </p>
          </div>

          <div className="text-slate-400 text-sm">
            hello@costagrowthmedia.com
          </div>
        </div>
      </footer>
    </div>
  )
}
