import MainHeading from "@/components/main-header";

export default function About() {
  return (
    <main className="container mx-auto px-4 py-8">
      <section className="text-center mb-10">
        <MainHeading title="About Us" />
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          At DoxADD, we help businesses build beautiful, scalable, and secure
          web solutions. Explore our best sellers below or contact us to bring
          your project to life.
        </p>
      </section>
    </main>
  );
}
