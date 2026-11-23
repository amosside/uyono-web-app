
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import Beliefs from "@/components/about/Beliefs";
import HowItWorks from "@/components/about/HowItWorks";
import Roadmap from "@/components/about/Roadmap";

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-teal-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 py-12">
          <p className="inline-block rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
            About Uyono
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            An academic library that{" "}
            <span className="bg-gradient-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent">
              SIGNS
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Most school books and videos are made for hearing children. Deaf
            children often have to learn through a language that is not their
            first one. Uyono explains school subjects in Nigerian Sign
            Language, so children can learn in the language they understand
            best.
          </p>
        </div>
      </section>

      <Beliefs />
      <HowItWorks />

      {/* Who is behind it */}
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="flex flex-col gap-5 rounded-[2rem] border border-teal-100 bg-white p-8 shadow-[0_8px_30px_rgba(15,118,110,0.06)] sm:flex-row sm:items-center">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
            <Heart className="h-8 w-8" aria-hidden="true" />
          </span>

          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Who makes Uyono
            </h2>

            <p className="mt-1 text-slate-600">
              Uyono is built by Femi Oriodofe, a software developer and
              Nigerian Sign Language educator. It is an early version, and
              it will get better with help and contributions from Deaf
              people, teachers and families.
            </p>
          </div>
        </div>
      </section>

      <Roadmap />

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-14">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-700 to-teal-600 p-8 text-center text-white shadow-xl shadow-teal-100 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10" />

          <div className="relative">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Want to help?
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-teal-50">
              Teachers can add lessons. Everyone can tell us what to improve.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/teach"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-teal-800 transition hover:-translate-y-0.5 hover:bg-teal-50"
              >
                Add a lesson
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Send feedback
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
