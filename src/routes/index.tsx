import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/portfolio/About";
import { Certificates } from "@/components/portfolio/Certificates";
import { Contact } from "@/components/portfolio/Contact";
import { Education } from "@/components/portfolio/Education";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Journey } from "@/components/portfolio/Journey";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";

type HomeSearch = { category?: string; project?: string };

const title = "Aprilia Melani's Portfolio — Machine Learning, MLOps & Data Engineering";
const description =
  "Portfolio of Aprilia Melani, an Informatics Engineering graduate turning data into intelligent solutions through machine learning, MLOps, data engineering and data science.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const result: HomeSearch = {};
    const category = search["category"];
    const project = search["project"];
    if (typeof category === "string" && category) result.category = category;
    if (typeof project === "string" && project) result.project = project;
    return result;
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const update = (changes: { category?: string | undefined; project?: string | undefined }) => {
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const merged = { ...prev, ...changes };
        const next: HomeSearch = {};
        if (merged.category) next.category = merged.category;
        if (merged.project) next.project = merged.project;
        return next;
      },
    });
  };

  return (
    <div className="min-h-screen overflow-x-clip">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects
          category={search.category}
          openSlug={search.project}
          onCategoryChange={(category) => update({ category })}
          onOpenChange={(project) => update({ project })}
        />
        <Journey />
        <Certificates />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
