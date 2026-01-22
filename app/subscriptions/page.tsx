export default function SubscriptionsPage() {
  return (
    <main className="bg-white">
      
      {/* HERO */}
      <section className="bg-[#0f1f17] text-white py-32">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl mb-6">
            Millco Monthly Essentials
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            A curated monthly subscription delivering export-grade food
            essentials to families who value purity, consistency, and trust.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl mb-10">
            Why a Millco Subscription?
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Modern families are busy. Quality food should not be a compromise.
            Millco Monthly Essentials ensures your household receives carefully
            selected oils, spices, and staples every month — without repeated
            decision-making or uncertainty.
          </p>
        </div>
      </section>

      {/* SUBSCRIPTION CARDS */}
      <section className="bg-[#faf9f6] py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl mb-20 text-center">
            Choose Your Subscription
          </h2>

          <div className="grid md:grid-cols-3 gap-12">

            {/* BASIC */}
            <div className="bg-white rounded-3xl p-10 shadow-md">
              <h3 className="text-2xl mb-4">Kerala Essentials</h3>
              <p className="text-gray-600 mb-8">
                Designed for everyday family cooking with essential staples.
              </p>

              <ul className="space-y-4 text-sm text-gray-700 mb-10">
                <li>• Premium rice selection</li>
                <li>• Cold-pressed cooking oil</li>
                <li>• Core export-grade spices</li>
                <li>• Monthly home delivery</li>
              </ul>

              <a
                href="https://wa.me/971XXXXXXXXX"
                className="block text-center px-6 py-4 bg-green-900 text-white rounded-xl"
              >
                Enquire via WhatsApp
              </a>
            </div>

            {/* PREMIUM */}
            <div className="bg-white rounded-3xl p-10 shadow-xl border-2 border-green-900">
              <h3 className="text-2xl mb-4">Kerala Premium</h3>
              <p className="text-gray-600 mb-8">
                A refined selection for families seeking higher variety and quality.
              </p>

              <ul className="space-y-4 text-sm text-gray-700 mb-10">
                <li>• Premium rice varieties</li>
                <li>• Cold-pressed oil (higher quantity)</li>
                <li>• Expanded spice selection</li>
                <li>• Nuts or natural paste inclusion</li>
                <li>• Priority monthly delivery</li>
              </ul>

              <a
                href="https://wa.me/971XXXXXXXXX"
                className="block text-center px-6 py-4 bg-green-900 text-white rounded-xl"
              >
                Enquire via WhatsApp
              </a>
            </div>

            {/* SIGNATURE */}
            <div className="bg-white rounded-3xl p-10 shadow-md">
              <h3 className="text-2xl mb-4">Millco Signature</h3>
              <p className="text-gray-600 mb-8">
                Our most exclusive subscription — personally curated and limited.
              </p>

              <ul className="space-y-4 text-sm text-gray-700 mb-10">
                <li>• Founder-selected rice & oils</li>
                <li>• Export-grade spice assortment</li>
                <li>• Nuts & specialty items</li>
                <li>• Monthly surprise inclusion</li>
                <li>• White-glove delivery</li>
              </ul>

              <a
                href="https://wa.me/971502923935"
                className="block text-center px-6 py-4 bg-green-900 text-white rounded-xl"
              >
                Enquire via WhatsApp
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl mb-8">
            A Subscription Built on Trust
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Millco subscriptions are not mass-packed boxes.
            Every item is selected with the same standard we apply
            to our in-store products — export quality, consistency,
            and transparency.
          </p>
        </div>
      </section>

    </main>
  );
}
