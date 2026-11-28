import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact us for the Nextjs Starter Frontend",
};

const ContactPage = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">Contact</h1>
        <p className="text-lg">Get in touch with us.</p>
      </div>
    </section>
  );
};

export default ContactPage;
