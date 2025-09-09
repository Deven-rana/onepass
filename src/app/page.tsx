import Link from "next/link";
import Image from "next/image";

export default function Landing() {
  return (
    <main className="min-h-dvh flex flex-col items-center bg-white">
      {/* Header */}
      <header className="w-full max-w-sm relative flex items-center justify-center py-4">
        <div className="text-2xl font-extrabold text-[#00C2C7]">OnePass</div>
        <Link href="/explore" className="absolute right-4 text-[#00C2C7] font-semibold">
          Login
        </Link>
      </header>

      {/* Content container */}
      <section className="w-full max-w-sm px-5">
        {/* Hero illustration (PNG from /public) */}
        <div className="mx-auto mt-2 mb-6 flex items-center justify-center">
          <Image
            src="/landing-hero.png"
            alt="Hero illustration"
            width={240}
            height={180}
            priority
          />
        </div>

        {/* Tagline */}
        <h1 className="text-[32px] leading-[36px] font-extrabold text-center">
          One membership.<br />All of fitness.
        </h1>

        {/* Primary CTA */}
        <div className="mt-6">
          <Link
            href="/explore"
            className="block w-full text-center bg-[#00C2C7] text-white font-semibold rounded-2xl py-3 text-lg"
          >
            Explore Venues
          </Link>
        </div>

        {/* Value Props */}
        <div className="mt-8 space-y-6">
          {/* Save money */}
          <div className="flex gap-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-[#EAFBFC] flex items-center justify-center">
              <span className="text-[#00C2C7] text-base">💰</span>
            </div>
            <div>
              <div className="font-semibold text-[17px]">Save money</div>
              <div className="text-[14px] text-gray-600">
                Cheaper than multiple memberships
              </div>
            </div>
          </div>

          {/* Unlimited variety */}
          <div className="flex gap-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-[#EAFBFC] flex items-center justify-center">
              <span className="text-[#00C2C7] text-base">🔄</span>
            </div>
            <div>
              <div className="font-semibold text-[17px]">Unlimited variety</div>
              <div className="text-[14px] text-gray-600">
                Gyms, yoga, sports & more
              </div>
            </div>
          </div>

          {/* Simplicity */}
          <div className="flex gap-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-[#EAFBFC] flex items-center justify-center">
              <span className="text-[#00C2C7] text-base">✨</span>
            </div>
            <div>
              <div className="font-semibold text-[17px]">Simplicity</div>
              <div className="text-[14px] text-gray-600">
                One pass, no hassle
              </div>
            </div>
          </div>
        </div>

        {/* Footer link */}
        <div className="mt-10 mb-16 text-center">
          <button className="text-[#00C2C7] font-medium underline-offset-4 hover:underline">
            Partner with us
          </button>
        </div>
      </section>
    </main>
  );
}
