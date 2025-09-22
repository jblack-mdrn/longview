export default function ReferralSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">Know a business owner we should meet?</h2>
        </div>

        <div className="bg-gradient-to-br from-carolina-blue to-navy-blue rounded-2xl p-8 lg:p-12 text-white text-center">
          <p className="text-xl mb-6 leading-relaxed max-w-3xl mx-auto">
            If you know a wonderful vertical software company that we should meet, please reach out to us below.
          </p>
          <p className="text-2xl font-bold mb-8">
            If we end up partnering with a company you introduce us to, we pay competitive referral fees of up to $100,000.
          </p>
        </div>
      </div>
    </section>
  );
}