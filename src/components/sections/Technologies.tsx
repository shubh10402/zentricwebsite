const techCategories = [
  {
    title: "Frontend",
    tagline: "Interfaces users love",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    tagline: "Powerful server-side logic",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "Python",
      "Laravel",
      "Django",
    ],
  },
  {
    title: "Mobile",
    tagline: "Apps for every screen",
    items: ["React Native", "Flutter", "Android", "iOS", "Firebase"],
  },
  {
    title: "CMS & E-commerce",
    tagline: "Content & online stores",
    items: ["WordPress", "Shopify", "WooCommerce", "Strapi"],
  },
  {
    title: "Database",
    tagline: "Reliable data layers",
    items: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Supabase",
      "Prisma",
    ],
  },
  {
    title: "Cloud & DevOps",
    tagline: "Deploy, scale & ship fast",
    items: [
      "AWS",
      "Google Cloud",
      "Azure",
      "Cloudflare",
      "Docker",
      "Vercel",
      "Netlify",
      "Render",
      "Railway",
    ],
  },
];

export default function Technologies() {
  return (
    <section className="py-24 px-8 bg-linear-to-b from-blue-50/50 via-white to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Tech Stack
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Technologies We <span className="text-blue-600">Use</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-lg">
            Modern tools we rely on to build fast, scalable, and maintainable
            digital products.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {techCategories.map((category, index) => (
            <div
              key={category.title}
              className="group relative overflow-hidden rounded-3xl border border-blue-100/80 bg-white p-7 md:p-8 shadow-[0_8px_30px_rgba(37,99,235,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)]"
            >
              {/* Soft gradient wash on hover */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-blue-50/0 via-blue-50/0 to-blue-100/0 transition-all duration-300 group-hover:from-blue-50/80 group-hover:via-white group-hover:to-blue-50/40" />

              {/* Decorative corner glow */}
              <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-400/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-60" />

              <div className="relative">
                {/* Top accent bar */}
                <div className="mb-6 h-1 w-12 rounded-full bg-linear-to-r from-blue-600 to-blue-300 transition-all duration-300 group-hover:w-20" />

                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{category.tagline}</p>
                  </div>
                  <span className="shrink-0 text-4xl font-black leading-none text-blue-100 transition-colors duration-300 group-hover:text-blue-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full border border-blue-100 bg-linear-to-b from-white to-blue-50/50 px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-600 hover:text-white hover:shadow-md hover:shadow-blue-200/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
