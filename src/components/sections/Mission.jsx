import {
  Handshake,
  Rocket,
  Lightbulb,
  BadgeCheck,
  TrendingUp,
  Users,
} from "lucide-react";

const pillars = [
  {
    title: "Our Purpose",
    subTitle: "Building Businesses Through Technology",
    description:
      "We create modern digital solutions that help businesses build a stronger online presence, connect with their customers, and achieve sustainable growth. At Zentric, we combine thoughtful design, modern technology, and a clear understanding of business goals to deliver solutions that create real and lasting value.",
    image: "/images/aboutus/imgtwo.jpg",
  },
  {
    title: "Our Promise",
    subTitle: "Technology You Can Rely On",
    description:
      "We are committed to delivering reliable, high-quality digital solutions that meet your goals and create lasting value. From the first idea to ongoing support, we focus on clear communication, thoughtful execution, and long-term results.",
    icon: Handshake,
    image: "/images/aboutus/imgthree.jpg",
  },
  {
    title: "Our Impact",
    subTitle: "Technology That Makes a Difference",
    description:
      "We help businesses turn ideas into meaningful digital experiences that improve customer engagement, strengthen their online presence, and create new opportunities for growth.",
    icon: Rocket,
    image: "/images/aboutus/imgfour.jpg",
  },
];

const whatwestandfor = [
  {
    title: "Innovation",
    description:
      "We embrace modern technology to create solutions that keep businesses moving forward.",
    icon: Lightbulb,
  },
  {
    title: "Quality",
    description:
      "We focus on quality at every stage, from development to delivery.",
    icon: BadgeCheck,
  },
  {
    title: "Growth",
    description:
      "We build with your future in mind, creating scalable solutions that support your business as it grows.",
    icon: TrendingUp,
  },
  {
    title: "Partnership",
    description:
      "We believe great results come from strong collaboration & clear communication with our clients.",
    icon: Users,
  },
];

function MissionIllustration({ icon: Icon }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_8px_30px_rgba(37,99,235,0.06)]"
    >
      <div className="absolute inset-0 bg-linear-to-br from-blue-50/80 via-white to-white" />

      <div className="absolute -top-10 -right-8 h-44 w-44 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="absolute -bottom-12 -left-10 h-52 w-52 rounded-full bg-blue-100/80 blur-3xl" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-blue-100 md:h-64 md:w-64" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-40 w-40 rounded-full border border-dashed border-blue-200 md:h-48 md:w-48" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-blue-100 text-blue-600 shadow-sm md:h-24 md:w-24">
          <Icon size={34} strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}

export default function Mission() {
  return (
    <section className="bg-white px-5 py-16 md:px-8 md:py-24">
      <h2 className="mb-10 text-center text-3xl font-bold md:mb-14 md:text-5xl">
        Our <span className="text-blue-600">Purpose</span>,{" "}
        <span className="text-blue-600">Promise</span> &{" "}
        <span className="text-blue-600">Impact</span>
      </h2>

      <div className="mx-auto max-w-6xl space-y-12 md:space-y-24">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          const imageFirst = index % 2 === 0;

          return (
            
            <div
              key={pillar.title}
              className="grid items-center gap-6 md:grid-cols-2 md:gap-14"
            >
              <div className={imageFirst ? "md:order-1" : "md:order-2"}>
                {pillar.image ? (
                  <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <MissionIllustration icon={Icon} />
                )}
              </div>

              <div className={imageFirst ? "md:order-2" : "md:order-1"}>
                <h3 className="text-xl font-semibold text-gray-900 md:text-3xl">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-base font-medium text-blue-600 md:text-xl">
                  {pillar.subTitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-gray-500 md:text-xl">
                  {pillar.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* What We Stand For */}
      <div className="mx-auto mt-16 max-w-6xl md:mt-24">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="text-3xl font-bold md:text-5xl">
            What We <span className="text-blue-600">Stand For</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-500 md:text-xl">
            We stay focused on creating thoughtful digital experiences,
            delivering quality work, and building relationships that grow over
            time.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {whatwestandfor.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100 md:p-6"
              >
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-blue-50/0 to-blue-50/0 transition duration-300 group-hover:from-blue-50/80 group-hover:to-white" />

                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-200">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 transition duration-300 group-hover:text-blue-600 md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 md:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
