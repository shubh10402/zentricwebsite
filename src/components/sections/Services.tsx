import { Code2, Database, Megaphone, Palette, Search, Smartphone, Wrench } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Modern and fast websites built for your business.",
    icon: Code2,
  },
  {
    title: "Digital Marketing",
    desc: "Reach the right audience with data-driven campaigns that build your brand and drive real results.",
    icon: Megaphone,
  },
  {
    title: "Mobile App Development",
    desc: "Custom, responsive applications built for speed, clarity, and conversions.",
    icon: Smartphone,
  },
  {
    title:"CMS Development",
    desc: "Custom, responsive CMS built for speed, clarity, and conversions.",
    icon: Database,
  },
  {
    title:"Maintenance & Support",
    desc: "Ongoing support, updates, and monitoring.",
    icon: Wrench,
  }
];

export default function Services() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-10 text-center md:mb-14">
        <h2 className="text-3xl font-bold md:text-5xl">
          Our <span className="text-blue-600">Services</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-gray-500 md:text-xl">
          End-to-end digital solutions to help your business grow online.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 md:gap-6">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.title}
              className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 md:p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-semibold md:text-xl">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500 md:text-base">
                {service.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
