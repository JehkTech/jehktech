'use client';

import { FormEvent, useState } from 'react';
import {
  AGENCY_BRAND,
  AGENCY_PROJECTS,
  ENGINEERING_STACK,
  STUDIO_ROLES,
  type AgencyProject,
} from '@/data/jehktechData';

type FilterCategory = 'all' | 'clients' | 'saas' | 'fintech';

export default function AgencySections() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<AgencyProject | null>(
    null
  );
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'sent'>(
    'idle'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const clientProjects = AGENCY_PROJECTS.filter((p) => p.category === 'clients');
  const saasProjects = AGENCY_PROJECTS.filter((p) => p.category === 'saas');
  const fintechProjects = AGENCY_PROJECTS.filter(
    (p) => p.category === 'fintech'
  );

  const filteredProjects =
    filter === 'all'
      ? AGENCY_PROJECTS
      : AGENCY_PROJECTS.filter((p) => p.category === filter);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName || !trimmedEmail.includes('@') || !trimmedBrief) {
      setFormError('Please provide your name, a valid email, and project brief.');
      return;
    }

    setFormError(null);
    setFormState('submitting');

    setTimeout(() => {
      setFormState('sent');
      setName('');
      setEmail('');
      setBrief('');
      setTimeout(() => setFormState('idle'), 4000);
    }, 500);
  };

  return (
    <div className="relative z-[2] bg-black/80 backdrop-blur-md border-t border-white/15">
      {/* 01. Client Deployments */}
      <section
        id="clients"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24 border-b border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm text-white/60 mb-2">01 · Client Delivery</p>
            <h2
              className="text-2xl sm:text-4xl font-semibold text-white tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Client Deployments &amp; Infrastructure
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-white/5 border border-white/15 rounded-lg self-start">
            {(
              [
                { id: 'all', label: 'All Work' },
                { id: 'clients', label: 'Clients' },
                { id: 'saas', label: 'AI SaaS' },
                { id: 'fintech', label: 'Fintech' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-black'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(filter === 'all' ? clientProjects : filteredProjects).map(
            (project) => (
              <article
                key={project.id}
                className="border border-white/15 bg-black/60 p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-white/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-white/60 mb-3">
                    <span>{project.tag}</span>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white underline underline-offset-2 hover:opacity-60 whitespace-nowrap"
                      >
                        Live Site ↗
                      </a>
                    )}
                    {!project.url && project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white underline underline-offset-2 hover:opacity-60 whitespace-nowrap"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                  <h3
                    className="text-xl font-medium text-white mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-white/80">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-white/65">
                    {project.stack.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs text-white underline underline-offset-2 hover:opacity-60 cursor-pointer whitespace-nowrap"
                  >
                    Inspect Spec
                  </button>
                </div>
              </article>
            )
          )}
        </div>
      </section>

      {/* 02. AI SaaS Products */}
      <section
        id="products"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24 border-b border-white/10"
      >
        <div className="mb-12">
          <p className="text-sm text-white/60 mb-2">02 · Autonomous Software</p>
          <h2
            className="text-2xl sm:text-4xl font-semibold text-white tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            AI SaaS Products
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {saasProjects.map((project) => (
            <article
              key={project.id}
              className="border border-white/15 bg-black/60 p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-white/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-white/60 mb-3">
                  <span>{project.tag}</span>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline underline-offset-2 hover:opacity-60 whitespace-nowrap"
                    >
                      Visit ↗
                    </a>
                  )}
                </div>
                <h3
                  className="text-xl font-medium text-white mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-white/80">
                  {project.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="text-xs text-white/65">
                  {project.stack.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-xs text-white underline underline-offset-2 hover:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  Inspect Spec
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 03. Fintech & R0TK */}
      <section
        id="fintech"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24 border-b border-white/10"
      >
        <div className="mb-12">
          <p className="text-sm text-white/60 mb-2">
            03 · Markets &amp; Payment Rails
          </p>
          <h2
            className="text-2xl sm:text-4xl font-semibold text-white tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            R0TK &amp; Fintech Systems
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fintechProjects.map((project) => (
            <article
              key={project.id}
              className="border border-white/15 bg-black/60 p-6 flex flex-col justify-between gap-5 hover:border-white/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-white/60 mb-3">
                  <span>{project.tag}</span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline underline-offset-2 hover:opacity-60 whitespace-nowrap"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
                <h3
                  className="text-lg font-medium text-white mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {project.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-white/65">
                {project.stack.join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 04. Studio, Experience & Stack */}
      <section
        id="studio"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24 border-b border-white/10"
      >
        <div className="mb-12">
          <p className="text-sm text-white/60 mb-2">
            04 · Architecture &amp; Craft
          </p>
          <h2
            className="text-2xl sm:text-4xl font-semibold text-white tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Studio &amp; Engineering Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            {STUDIO_ROLES.map((role) => (
              <div
                key={role.title}
                className="border-b border-white/10 pb-6 last:border-b-0"
              >
                <div className="text-xs text-white/60 mb-1">
                  {role.period} · {role.organization}
                </div>
                <h3
                  className="text-lg font-medium text-white mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {role.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {role.description}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-5">
            {ENGINEERING_STACK.map((group) => (
              <div
                key={group.label}
                className="border border-white/15 bg-black/60 p-5"
              >
                <h3
                  className="text-sm font-medium text-white mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {group.label}
                </h3>
                <p className="text-sm text-white/75">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Contact */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-sm text-white/60 mb-2">05 · Direct Line</p>
            <h2
              className="text-2xl sm:text-4xl font-semibold text-white tracking-tight mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Start a Project
            </h2>
            <p className="text-sm sm:text-base text-white/80 mb-8 leading-relaxed">
              Need spatial web engineering, AI automation pipelines, or
              production fintech QA? Send a brief or reach out directly.
            </p>

            <div className="space-y-4 text-sm">
              <div>
                <div className="text-white/55 mb-1">Email</div>
                <a
                  href={`mailto:${AGENCY_BRAND.email}`}
                  className="text-white underline underline-offset-4 hover:opacity-60 break-all"
                >
                  {AGENCY_BRAND.email}
                </a>
              </div>
              <div>
                <div className="text-white/55 mb-1">Networks</div>
                <div className="flex flex-wrap gap-5">
                  <a
                    href={AGENCY_BRAND.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:opacity-60"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={AGENCY_BRAND.netlifyHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 hover:opacity-60"
                  >
                    3D Portfolio Hub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-white/15 bg-black/65 p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="agency-name"
                  className="block text-xs text-white/75 mb-2"
                >
                  Name
                </label>
                <input
                  id="agency-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or organization"
                  required
                  className="w-full bg-black/70 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label
                  htmlFor="agency-email"
                  className="block text-xs text-white/75 mb-2"
                >
                  Email
                </label>
                <input
                  id="agency-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="w-full bg-black/70 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label
                  htmlFor="agency-brief"
                  className="block text-xs text-white/75 mb-2"
                >
                  Project Brief
                </label>
                <textarea
                  id="agency-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Scope, timeline, and what we are building..."
                  required
                  className="w-full bg-black/70 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white resize-y"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-300" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={formState === 'submitting' || formState === 'sent'}
                className="inline-flex items-center justify-center bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium hover:bg-black hover:text-white border border-white transition-colors duration-200 cursor-pointer disabled:opacity-70"
              >
                {formState === 'idle' && 'Send Brief'}
                {formState === 'submitting' && 'Sending...'}
                {formState === 'sent' && 'Brief Received ✓'}
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <span>
            © {new Date().getFullYear()} {AGENCY_BRAND.name} ·{' '}
            {AGENCY_BRAND.founder}
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-white underline underline-offset-2 hover:opacity-60"
          >
            Back to top ↑
          </a>
        </footer>
      </section>

      {/* Project Inspector Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-30 bg-black/80 backdrop-blur-md flex items-center justify-center p-5"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-w-lg w-full border border-white/25 bg-black p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-white/60">
                {selectedProject.tag}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-sm text-white underline underline-offset-2 hover:opacity-60 cursor-pointer"
              >
                Close
              </button>
            </div>
            <h3
              id="project-modal-title"
              className="text-2xl font-semibold text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {selectedProject.title}
            </h3>
            <p className="text-sm leading-relaxed text-white/85">
              {selectedProject.description}
            </p>
            <div className="pt-3 border-t border-white/15 text-xs text-white/65">
              {selectedProject.stack.join(' · ')}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-white text-black rounded-full px-4 py-1.5 text-xs font-medium hover:bg-black hover:text-white border border-white transition-colors"
                >
                  Open Live Site ↗
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-transparent text-white rounded-full px-4 py-1.5 text-xs font-medium border border-white hover:bg-white hover:text-black transition-colors"
                >
                  View on GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
