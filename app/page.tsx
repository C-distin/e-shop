import { caprasimo } from "@/components/fonts";

export default function Page() {
  return (
    <main className="flex flex-col items-center min-h-screen">
      <section className="px-6 py-12 text-center">
        <h1 className={`${caprasimo.className} font-bold text-4xl`}>E-commerce Website Template</h1>
      </section>
    </main>
  );
}
