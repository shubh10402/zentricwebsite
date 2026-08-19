import Link from "next/link";

export default function Aboutus() {
  return (
    <section className="bg-white px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="text-3xl font-bold md:text-5xl">
            About <span className="text-blue-600">Us</span>
          </h2>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <p className="text-base leading-relaxed text-gray-500 md:text-xl">
              Zentric is a digital technology company focused on helping
              businesses build and strengthen their digital presence.
              <br />
              We work closely with our clients to understand their objectives
              and provide technology solutions that fit their business needs.
            </p>
            <p className="mt-5 text-base leading-relaxed text-gray-500 md:text-xl">
              From websites and applications to digital marketing, we offer a
              range of digital services under one roof.
              <br />
              Our focus is on combining modern technology, clean design, and
              practical thinking to deliver reliable solutions that support
              business growth.
            </p>
            {/* <Link
              href="/aboutus"
              className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-2.5 text-lg font-medium text-white transition hover:bg-blue-700"
            >
              Explore More
            </Link> */}
          </div>

          <div className="order-1 flex w-full items-center justify-center md:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/imageone.jpg"
              alt="About Zentric Technologies"
              className="h-auto w-full object-contain md:scale-125"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
