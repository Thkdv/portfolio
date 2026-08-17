import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Section from "@/components/Section";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6">
        <Hero />

        <Section id="projects" title="Selected work">
          <Projects />
        </Section>

        <Section id="experience" title="Experience">
          <Experience />
        </Section>

        <Section id="about" title="About">
          <About />
        </Section>

        <Section id="contact" title="Contact">
          <Contact />
        </Section>
      </main>
      <Footer />
    </>
  );
}
