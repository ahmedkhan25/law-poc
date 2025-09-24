import Image from "next/image";
import Link from "next/link";
import PlatformCarousel from "./components/PlatformCarousel";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <video
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-40"
        playsInline
        autoPlay
        muted
        loop
        poster="/eco-city.png"
      >
        <source src="/video/video-intro2.mp4" type="video/mp4" />
        <source src="/video/video-intro1.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-white/75 via-white/60 to-white/25" />

      <div className="relative z-10">
      <span className="absolute right-6 md:right-10 lg:right-16 top-4 text-sm text-neutral-700">Architecture Preview</span>

      <main className="px-6 md:px-10 lg:px-16 pb-16">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-end pt-10 md:pt-16 lg:pt-24">
          <div className="order-2 lg:order-1">
            <PlatformCarousel />
          </div>
          <div className="order-1 lg:order-2 flex flex-col max-w-xl lg:self-end lg:pb-4">
            <div className="flex items-center justify-end gap-3">
              <Image
                src="/eco-logo-trans.png"
                alt="Ecoheart"
                width={360}
                height={108}
                className="drop-shadow-lg w-[260px] md:w-[320px] lg:w-[360px] h-auto"
                priority
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)] max-w-[20ch] mt-2">
              From Data Overload to Decisions That Matter
            </h1>
            <p className="mt-4 text-neutral-700 text-base md:text-lg max-w-[52ch]">
              Ecoheart transforms complex city and organizational data into ethical, human-first
              intelligence for action on climate, resilience, and growth.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/overview" className="px-5 py-2.5 rounded-full bg-[var(--brand-purple)] text-white text-sm font-medium">Platform Architecture</Link>
              <Link href="/pilot" className="px-5 py-2.5 rounded-full border border-neutral-300 text-sm font-medium">Start Your Pilot</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 mt-8">
        <div className="px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <div>© {new Date().getFullYear()} Ecoheart. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="https://www.linkedin.com/company/ecoheart/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.943v5.663H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.604 0 4.27 2.372 4.27 5.455v6.288zM5.337 7.433c-1.144 0-2.069-.927-2.069-2.068 0-1.144.925-2.07 2.069-2.07 1.143 0 2.069.926 2.069 2.07 0 1.141-.926 2.068-2.069 2.068zM7.114 20.452H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.555C0 23.229.792 24 1.771 24h20.451C23.2 24 24 23.229 24 22.277V1.723C24 .771 23.2 0 22.225 0z"/></svg>
              LinkedIn
            </Link>
            <Link href="https://ecoheart.ai" target="_blank" rel="noopener noreferrer" className="hover:underline">ecoheart.ai</Link>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
