import TeachFlow from "@/components/teach/TeachFlow";

export const metadata = { title: "Teach" };

export default function TeachPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Add a lesson</h1>
      <p className="mt-2 mb-8 text-lg text-slate-600">
        Type or speak your lesson. Uyono turns it into sign for the children.
      </p>
      <TeachFlow />
    </section>
  );
}