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
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-violet-200/60 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 py-12">
          <p className="inline-block rounded-full bg-violet-100 px-4 py-1 text-sm font-bold text-violet-700">About Uyono</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            A school library that{" "}
            <span className="bg-violet-600/60 bg-clip-text text-transparent">signs back.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Most school books and videos are made for hearing children. Deaf children often have to learn through a language that is not their first one. Uyono explains school subjects in Nigerian Sign Language, so children can learn in the language they understand best.
          </p>
        </div>
      </section>

      <Beliefs />
      <HowItWorks />

      {/* Who is behind it */}
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="flex flex-col gap-5 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-violet-100 sm:flex-row sm:items-center">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
            <Heart className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Who makes Uyono</h2>
            <p className="mt-1 text-slate-600">
              Uyono is built by Femi Oriodofe, a software developer and Nigerian Sign Language educator. It is an early version, and it will get better with help from Deaf people, teachers and families.
            </p>
          </div>
        </div>
      </section>

      <Roadmap />

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-14">
        <div className="rounded-[2rem] bg-violet-600 p-8 text-center text-white sm:p-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Want to help?</h2>
          <p className="mx-auto mt-2 max-w-lg text-violet-100">Teachers can add lessons. Everyone can tell us what to improve.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/teach" className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-violet-700 transition hover:-translate-y-0.5">
              Add a lesson <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/70 px-6 py-3 font-bold text-white transition hover:bg-white/10">
              Send feedback
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}