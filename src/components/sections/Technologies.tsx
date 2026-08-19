type TechItem = {
  name: string;
  icon: string;
};

type TechCategory = {
  title: string;
  tagline: string;
  items: TechItem[];
};

const techCategories: TechCategory[] = [
  {
    title: "Frontend Development",
    tagline: "Fast, modern, and responsive frontend development.",
    items: [
      { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/000000" },
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.simpleicons.org/typescript/3178C6",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.simpleicons.org/bootstrap/7952B3",
      },
    ],
  },
  {
    title: "Backend Development",
    tagline: "Powering secure, scalable, and reliable applications.",
    items: [
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/000000" },
      { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "Django", icon: "https://cdn.simpleicons.org/django/092E20" },
    ],
  },
  {
    title: "Mobile App Development",
    tagline: "Smart mobile apps for modern businesses",
    items: [
      {
        name: "React Native",
        icon: "https://cdn.simpleicons.org/react/61DAFB",
      },
      { name: "Flutter", icon: "https://cdn.simpleicons.org/flutter/02569B" },
      { name: "Android", icon: "https://cdn.simpleicons.org/android/3DDC84" },
      { name: "iOS", icon: "https://cdn.simpleicons.org/apple/000000" },
      {
        name: "Firebase",
        icon: "https://cdn.simpleicons.org/firebase/FFCA28",
      },
    ],
  },
  {
    title: "CMS & E-commerce Solutions",
    tagline: "Flexible and easy-to-use content management systems for modern businesses.",
    items: [
      {
        name: "WordPress",
        icon: "https://cdn.simpleicons.org/wordpress/21759B",
      },
      { name: "Shopify", icon: "https://cdn.simpleicons.org/shopify/7AB55C" },
      {
        name: "WooCommerce",
        icon: "https://cdn.simpleicons.org/woo/96588A",
      },
      { name: "Strapi", icon: "https://cdn.simpleicons.org/strapi/4945FF" },
    ],
  },
  {
    title: "Database Management",
    tagline: "Storing, managing, and securing your data for optimal performance.",
    items: [
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      {
        name: "PostgreSQL",
        icon: "https://cdn.simpleicons.org/postgresql/4169E1",
      },
      { name: "Redis", icon: "https://cdn.simpleicons.org/redis/DC382D" },
      {
        name: "Supabase",
        icon: "https://cdn.simpleicons.org/supabase/3FCF8E",
      },
      { name: "Prisma", icon: "https://cdn.simpleicons.org/prisma/2D3748" },
    ],
  },
  {
    title: "Cloud & DevOps",
    tagline: "Reliable cloud infrastructure built for growth and scalability.",
    items: [
      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      {
        name: "Google Cloud",
        icon: "https://cdn.simpleicons.org/googlecloud/4285F4",
      },
      {
        name: "Azure",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
      },
      {
        name: "Cloudflare",
        icon: "https://cdn.simpleicons.org/cloudflare/F38020",
      },
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/000000" },
      { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify/00C7B7" },
      { name: "Render", icon: "https://cdn.simpleicons.org/render/46E3B7" },
      { name: "Railway", icon: "https://cdn.simpleicons.org/railway/0B0D0E" },
    ],
  },
];

export default function Technologies() {
  return (
    <section className="bg-white px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600 ">
            Tech Stack
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            Modern <span className="text-blue-600">Technologies</span>
            <br className="md:hidden" /> We{" "}
            <span className="text-blue-600">Trust</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-500 md:text-xl">
            We use reliable, modern technologies to build fast, scalable,
            secure, and future-ready digital solutions.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {techCategories.map((category) => (
            <div
              key={category.title}
              className="group relative overflow-hidden rounded-3xl border border-blue-100/80 bg-white p-5 shadow-[0_8px_30px_rgba(37,99,235,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)] md:p-8"
            >
              <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-blue-50/0 via-blue-50/0 to-blue-100/0 transition-all duration-300 group-hover:from-blue-50/80 group-hover:via-white group-hover:to--50/40" />

              <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-400/10 opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="mb-5 h-1 w-12 rounded-full bg-linear-to-r from-blue-600 to-blue-300 transition-all duration-300 group-hover:w-24 md:mb-6" />

                <div className="mb-5 flex items-start justify-between gap-4 md:mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 md:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-500 md:text-base">
                      {category.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((tech) => (
                    <span
                      key={tech.name}
                      className="group/tech inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.20] hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 hover:shadow-[0_8px_20px_rgba(37,99,235,0.18)] md:px-4 md:py-2"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tech.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] shrink-0 object-contain transition-transform duration-300 group-hover/tech:scale-110"
                        loading="lazy"
                      />
                      {tech.name}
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
