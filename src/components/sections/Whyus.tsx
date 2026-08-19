import { Code2, Clock, Handshake, Brain } from "lucide-react";

const points = [
  {
    title: "Custom Solutions",
    desc: "Every project is tailored to match your business goals and vision.",
    icon:Brain,
  },
  {
    title: "Modern Technology",
    desc: "We build future-ready digital solutions using modern tools and technologies.",
    icon:Code2,
  },
  {
    title: "Long-Term Support",
    desc: "From launch to future growth, we're here to support your digital journey.",
    icon:Handshake,
  },
  {
    title: "On-Time Delivery",
    desc: "Efficient planning and timely execution to keep your project on track.",
    icon: Clock,
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="text-3xl font-bold md:text-5xl">
            Why <span className="text-blue-600">Choose</span> Zentric
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-500 md:text-xl">
            We provide solutions that help your business grow faster.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {points.map((point) => (
            <div
              key={point.title}
              className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 md:p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                <point.icon size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold md:text-xl">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-500 md:text-base">
                  {point.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
