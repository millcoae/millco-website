export default function ContactPage() {
  return (
    <main className="bg-white">

      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl mb-10">
            Contact Millco
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            For enquiries, subscriptions, or store visits, reach out to us
            through the details below.
          </p>
        </div>
      </section>

      <section className="bg-[#faf9f6] py-32">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-start">

          {/* CONTACT DETAILS */}
          <div className="space-y-8 text-lg text-gray-700">
            <p>
              <strong>Company:</strong><br />
              Millco Foodstuff Trading L.L.C
            </p>

            <p>
              <strong>Address:</strong><br />
              Office No. 2401, Clover Bay Building,<br />
              Business Bay, Dubai, UAE
            </p>

            <p>
              <strong>Phone & WhatsApp:</strong><br />
              +971 50 292 3935
            </p>

            <a
              href="https://wa.me/971502923935"
              className="inline-block mt-6 px-8 py-4 bg-green-900 text-white rounded-xl"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* GOOGLE MAP */}
          <div className="w-full h-[420px] rounded-3xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Clover%20Bay%20Business%20Bay%20Dubai&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </section>

    </main>
  );
}
