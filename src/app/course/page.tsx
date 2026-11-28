import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course",
  description: "Course page for the Nextjs Starter Frontend",
};

const CoursePage = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">Course</h1>
        <p className="text-lg">Explore our course offerings.</p>
      </div>
    </section>
  );
};

export default CoursePage;
