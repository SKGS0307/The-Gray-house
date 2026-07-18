import Link from "next/link";
import Image from "next/image";
import { ux } from "@/lib/images";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src={ux("1414235077428-338989a2e8c0", 1600, 70)}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="container-luxe relative z-10 text-center">
        <p className="eyebrow mb-4">A table that doesn&apos;t exist</p>
        <h1 className="font-display text-[26vw] leading-none text-gradient-gold md:text-[16rem]">
          404
        </h1>
        <p className="mx-auto mt-4 max-w-md font-accent text-xl text-grey">
          This page slipped off the menu. But the terrace is still warm and the
          coffee&apos;s still on.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-gold px-7 py-3.5 font-body text-sm font-medium text-ink transition-colors hover:bg-gold-soft"
          >
            Back Home
          </Link>
          <Link
            href="/menu"
            className="rounded-full glass px-7 py-3.5 font-body text-sm text-cream transition-colors hover:text-gold"
          >
            Explore the Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
