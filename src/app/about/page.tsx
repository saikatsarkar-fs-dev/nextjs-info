import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About the Nextjs Starter Frontend",
};

const AboutPage = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">About</h1>
        <p className="text-lg">Production grade Next.js starter template.</p>
      </div>
    </section>
  );
};

export default AboutPage;
