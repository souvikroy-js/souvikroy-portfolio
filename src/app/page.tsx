import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Page | Portfolio",
  description: "Home page of Portfolio",
};

const page = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">Home Page</section>
  );
};

export default page;
