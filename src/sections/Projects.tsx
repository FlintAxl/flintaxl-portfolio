import { useEffect, useState } from "react";
import { projects, categories, type Project } from "../data/projects";

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const hasWriteup = Boolean(project.writeup && project.writeup.length > 0);

  return (
    <article className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white/85 dark:bg-black/40 backdrop-blur overflow-hidden shadow-sm dark:shadow-none flex flex-col">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full border ${
                project.status === "Completed"
                  ? "border-emerald-600/40 dark:border-emerald-500/50 text-emerald-700 dark:text-emerald-400"
                  : "border-blue-600/40 dark:border-blue-500/50 text-blue-700 dark:text-blue-400"
              }`}
            >
              {project.status}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full border border-emerald-600/40 dark:border-emerald-500/50 text-emerald-700 dark:text-emerald-400">
                Featured
              </span>
            )}
            {hasWriteup && (
              <span className="px-2.5 py-1 rounded-full border border-neutral-300 dark:border-white/15 text-neutral-700 dark:text-neutral-300">
                Write-up
              </span>
            )}
          </div>
          <span className="text-neutral-500 shrink-0">{project.date}</span>
        </div>

        <h3 className="text-lg font-bold mb-3">{project.title}</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="w-full py-2.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-black text-sm font-semibold hover:bg-emerald-500 dark:hover:bg-emerald-400 transition cursor-pointer"
        >
          {hasWriteup ? "Read Write-up" : "Project Overview"}
        </button>

        {(project.codeUrl || project.demoUrl) && (
          <div className="flex gap-2 mt-3">
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg border border-neutral-300 dark:border-white/10 text-center text-sm text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-white/30 transition"
              >
                Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg border border-neutral-300 dark:border-white/10 text-center text-sm text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-white/30 transition"
              >
                {project.demoLabel ?? "Demo"}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    caption?: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImage, onClose]);

  const hasWriteup = Boolean(project.writeup && project.writeup.length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className={`w-full ${hasWriteup ? "max-w-3xl" : "max-w-2xl"} max-h-[85vh] overflow-y-auto rounded-2xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-neutral-950 p-6 md:p-8 shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
              <span className="text-emerald-600 dark:text-emerald-400">
                {project.category}
              </span>
              <span className="text-neutral-400 dark:text-neutral-600">·</span>
              <span className="text-neutral-600 dark:text-neutral-400">
                {project.date}
              </span>
              <span className="text-neutral-400 dark:text-neutral-600">·</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {project.status}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="text-2xl font-bold text-neutral-900 dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-lg border border-neutral-200 dark:border-white/10 text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-white/30 transition cursor-pointer"
          >
            close
          </button>
        </div>

        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
          {project.description}
        </p>

        {hasWriteup && project.writeup ? (
          <>
            <h4 className="text-xs tracking-widest uppercase text-neutral-500 mb-4">
              walkthrough &amp; proof of work
            </h4>
            <div className="space-y-6 mb-6">
              {project.writeup.map((step, index) => {
                const stepImages =
                  step.images && step.images.length > 0
                    ? step.images
                    : step.image
                      ? [{ src: step.image, caption: step.imageCaption }]
                      : [];

                return (
                  <div
                    key={step.title}
                    className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/50 p-4 md:p-5"
                  >
                    <div className="flex items-baseline gap-2.5 mb-2">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        0{index + 1}
                      </span>
                      <h5 className="text-base font-bold text-neutral-900 dark:text-white">
                        {step.title}
                      </h5>
                    </div>

                    <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-3">
                      {step.summary}
                    </p>

                    {step.command && (
                      <pre className="mb-3 overflow-x-auto rounded-lg border border-neutral-800 dark:border-white/10 bg-neutral-900 dark:bg-black px-3 py-2 text-xs text-emerald-400">
                        <code>{step.command}</code>
                      </pre>
                    )}

                    {stepImages.length > 0 && (
                      <div
                        className={`mt-3 grid gap-3 ${
                          stepImages.length > 1
                            ? "grid-cols-1 sm:grid-cols-2"
                            : "grid-cols-1"
                        }`}
                      >
                        {stepImages.map((img) => (
                          <figure key={img.src}>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxImage({
                                  src: img.src,
                                  caption: img.caption,
                                })
                              }
                              className="group block w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-white/10 hover:border-emerald-500 dark:hover:border-emerald-400/50 transition cursor-zoom-in"
                            >
                              <img
                                src={img.src}
                                alt={img.caption ?? step.title}
                                className={`w-full object-contain bg-neutral-900 dark:bg-black ${
                                  stepImages.length > 1 ? "h-44" : "max-h-72"
                                }`}
                              />
                            </button>
                            {img.caption && (
                              <figcaption className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                                {img.caption} (click to enlarge)
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <h4 className="text-xs tracking-widest uppercase text-neutral-500 mb-3">
              key highlights
            </h4>
            <ul className="space-y-3 mb-6">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed"
                >
                  <span className="text-emerald-600 dark:text-emerald-400 shrink-0">
                    &gt;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <h4 className="text-xs tracking-widest uppercase text-neutral-500 mb-3">
          technologies
        </h4>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs rounded border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.codeUrl || project.demoUrl) && (
          <div className="flex gap-3 pt-4 border-t border-neutral-200 dark:border-white/10">
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-black text-sm font-semibold hover:bg-emerald-500 dark:hover:bg-emerald-400 transition"
              >
                View Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-white/15 text-sm text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-white/30 transition"
              >
                {project.demoLabel ?? "Live Demo"}
              </a>
            )}
          </div>
        )}
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-60 flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxImage(null);
          }}
        >
          <img
            src={lightboxImage.src}
            alt={lightboxImage.caption ?? "Enlarged screenshot"}
            className="max-w-full max-h-[85vh] rounded-lg border border-white/15 object-contain"
          />
          {lightboxImage.caption && (
            <p className="mt-3 text-xs text-neutral-300 text-center max-w-2xl">
              {lightboxImage.caption}
            </p>
          )}
          <span className="mt-2 text-xs text-neutral-500">
            Click anywhere or press Esc to close
          </span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">projects</h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl">
          Selected cybersecurity capstones, systems administration labs, and
          applied AI projects.
        </p>

        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-lg border text-sm transition-colors cursor-pointer ${
                active === c
                  ? "bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400"
                  : "border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
