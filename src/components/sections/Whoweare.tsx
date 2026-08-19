// You can use the @ alias if your Next.js/tsconfig paths are set up correctly AND the image file actually exists at the given path.
// However, for static image imports with Next.js, the alias sometimes fails if not properly configured in both `jsconfig.json`/`tsconfig.json` and `next.config.js` (or if the image is not located under the public directory or available as a real file).
// If the configuration is correct and the file physically exists, the following *should* work:

import imgone from "../../../public/images/aboutus/imgone.jpg";
import imgtwo from "../../../public/images/aboutus/imgtwo.jpg";
// If you get "Module not found" or "image not found" errors, check that:
//  - The file `/public/images/aboutus/imgone.jpg` actually exists (relative to your project root).
//  - Your `tsconfig.json` or `jsconfig.json` has the alias: `"@": ["src"]` and your tooling (webpack, next, etc.) are configured for it.
//  - Try restarting your development server after adding new files.


export default function Whoweare() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-16">
        <div className="text-center md:text-left">
          <p className="text-base leading-relaxed text-gray-500 md:text-xl">
            Every great business starts with an idea.
            <br />
            At Zentric, our mission is to turn those ideas into meaningful
            digital experiences that create real business impact.
          </p>

          <p className="mt-5 text-base leading-relaxed text-gray-500 md:text-xl">
            We create solutions that solve real business challenges. Every
            website, application, and digital strategy is thoughtfully designed
            to strengthen your brand, improve customer experiences, and help
            your business grow with confidence.
          </p>
          <p className="mt-5 text-base leading-relaxed text-gray-500 md:text-xl">
            More than delivering digital services, we build long-term
            partnerships. By combining creativity, innovation, and modern
            technology, we create reliable, scalable, and user-focused solutions
            that help businesses succeed in an ever-changing digital world.
          </p>
        </div>

        <div className="flex h-[400px] w-full items-center justify-center border-gray-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgone.src} alt="Who we are" width={500} height={500} />
        </div>
      </div>
    </section>
  );
}
