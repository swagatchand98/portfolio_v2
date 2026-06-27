import Header from "@/components/Header";
import Contributions from "@/components/Contributions";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-16 sm:py-24">
      <Header />
      <Contributions />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Quote />
      <Footer />
    </main>
  );
}
