import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen w-full bg-white text-gray-900 flex flex-col justify-between relative overflow-hidden pt-20 md:pt-24"
    >
      {/* Subtle Grid Background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] opacity-60"
      />

      {/* Top Accent Bar */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 pt-8 flex items-center justify-between">
        <span className="text-xs tracking-widest uppercase text-gray-500">
          Error Page
        </span>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-full">
          <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
          Status 404
        </span>
      </div>

      {/* Main Content */}
      <section className="relative z-10 flex-1 flex items-center">
        <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Giant 404 */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="relative">
              <h1 className="font-display mt-8 select-none font-bold leading-none tracking-tight text-gray-900 text-[clamp(7rem,24vw,20rem)] py-[0.08em]">
                4<span className="text-red-600">0</span>4
              </h1>
              {/* Red underline bar */}
              <div className="h-2 w-28 md:w-36 bg-red-600 rounded-full mt-2" />
            </div>
          </div>

          {/* Right: Copy + Actions */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Page not found
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              We looked everywhere, even under the couch cushions. The page may
              have moved, been renamed, or never existed.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-white font-medium shadow-md shadow-red-600/20 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 transition"
              >
                Go Home
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-gray-300 px-5 py-3 text-gray-800 font-medium hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 transition"
              >
                Contact Support
              </Link>
            </div>

            {/* Helpful quick links */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">
                Quick links
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/about"
                  className="text-sm text-red-700 hover:text-red-800 underline underline-offset-4"
                >
                  About Us
                </Link>
                <span className="text-gray-300">•</span>
                <Link
                  href="/above-ground-tanks"
                  className="text-sm text-red-700 hover:text-red-800 underline underline-offset-4"
                >
                  Above Ground Tanks
                </Link>
                <span className="text-gray-300">•</span>
                <Link
                  href="/underground-tanks"
                  className="text-sm text-red-700 hover:text-red-800 underline underline-offset-4"
                >
                  Underground Tanks
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Decoration */}
      <footer className="relative z-10">
        <div className="h-2 w-full bg-linear-to-r from-red-600 via-red-500 to-rose-600" />
      </footer>
    </main>
  );
}
