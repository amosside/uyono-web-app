
import { Mail, Clock } from "lucide-react";
import FeedbackForm from "@/components/contact/FeedbackForm";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <span className="inline-flex rounded-full border border-teal-100 bg-teal-50 px-4 py-1.5 text-sm font-bold text-teal-800">
          GET IN TOUCH
        </span>

        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Talk to us
        </h1>

        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-slate-600">
          Are you a parent, a teacher or a student? Tell us what works and
          what does not. We want Uyono to be easy for every child.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4">
          <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm shadow-teal-200">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>

            <h2 className="mt-4 text-lg font-extrabold text-slate-900">
              Email
            </h2>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-1 block break-all font-bold text-teal-700 transition hover:text-teal-800 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-sm shadow-teal-900/5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>

            <h2 className="mt-4 text-lg font-extrabold text-slate-900">
              We reply in writing
            </h2>

            <p className="mt-1 leading-relaxed text-slate-600">
              Everything on this page is in writing, so you never need to
              phone us.
            </p>
          </div>
        </aside>

        <FeedbackForm />
      </div>
    </section>
  );
}
