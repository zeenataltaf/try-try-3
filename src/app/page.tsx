import Link from "next/link";

const services = [
  {
    title: "Website Development",
    desc: "Custom, fast and modern websites tailored to your business needs.",
    color: "from-pink-500 to-orange-400",
  },
  {
    title: "SEO & Marketing",
    desc: "Grow your audience and visibility with proven strategies.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Support & Maintenance",
    desc: "Reliable support to keep your website secure and running smoothly.",
    color: "from-purple-500 to-indigo-500",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute top-40 -right-40 w-96 h-96 bg-blue-500 opacity-30 blur-3xl rounded-full"></div>

      <div className="container mx-auto px-6 py-16 space-y-20 relative z-10">

        {/* Hero Section */}
        <section className="text-center space-y-6">
          <h2 className="text-4xl md:text-6xl font-extrabold bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text">
            Empowering Small Businesses
          </h2>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            We design powerful digital experiences that help small businesses
            grow, attract customers, and stand out online.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-4 px-8 py-3 text-white font-semibold rounded-xl
            bg-linear-to-r from-pink-500 to-purple-600
            shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            Get Started 🚀
          </Link>
        </section>

        {/* Services Section */}
        <section>
          <h3 className="text-3xl font-bold text-center mb-12">
            Our Services
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group relative p-6 rounded-2xl bg-white shadow-md
                hover:shadow-2xl transition duration-300 border"
              >
                {/* gradient top line */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-linear-to-r ${service.color}`}
                />

                <h4 className="font-bold text-xl mb-3">
                  {service.title}
                </h4>

                <p className="text-gray-600">
                  {service.desc}
                </p>

                <div className="mt-4 text-sm font-semibold text-purple-600 opacity-0 group-hover:opacity-100 transition">
                  Learn more →
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
