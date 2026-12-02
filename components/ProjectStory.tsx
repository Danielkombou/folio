import type { ProjectStory as ProjectStoryData } from "@/lib/data";

export function ProjectStory({ story }: { story: ProjectStoryData }) {
  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="scroll-mt-28 space-y-8"
    >
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          Case study
        </p>
        <h2
          id="case-study-heading"
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          {story.heading}
        </h2>
      </div>

      {story.sections.map((section) => (
        <div key={section.title} className="space-y-4">
          <h3 className="text-lg font-semibold tracking-tight">
            {section.title}
          </h3>
          <div className="space-y-5 text-base leading-relaxed text-foreground/90 sm:text-lg">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
