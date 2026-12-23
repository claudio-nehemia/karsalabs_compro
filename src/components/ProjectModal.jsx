import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { getWhatsAppLink } from '../data/projects';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const waHref = getWhatsAppLink(
    `Halo Karsa Labs, saya lihat studi kasus "${project.title}" di web portofolio. Saya mau tanya-tanya kalau mau bangun sistem yang mirip untuk usaha saya.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#141413]/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#E2E0D8] bg-[#F5F4EF] shadow-2xl sm:max-h-[90vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky top header for effortless closing on mobile */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#E2E0D8] bg-[#F5F4EF]/95 px-5 py-4 backdrop-blur-sm sm:px-8 sm:py-5">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                  project.status === 'live'
                    ? 'bg-[#E5EFEA] text-[#1F4E3D]'
                    : 'bg-[#E8E5DC] text-[#4C4B46]'
                }`}
              >
                {project.status === 'live' ? '● Live Project' : 'Konsep Siap Bangun'}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#61605A]">
                {project.industry} · {project.year}
              </span>
            </div>
            <h3
              id="modal-project-title"
              className="font-display text-xl font-bold tracking-tight text-[#141413] sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#61605A] sm:text-sm">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-lg border border-[#E2E0D8] bg-white p-2 text-[#61605A] transition hover:border-[#141413] hover:text-[#141413]"
            aria-label="Tutup detail proyek"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-5 sm:px-8 sm:py-6">
          {/* Preview */}
          <div className="mb-5">
            <ProjectVisual project={project} tall />
          </div>

          {/* Problem & Solution */}
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="rounded-xl border border-[#E2E0D8] bg-white p-4">
              <p className="font-mono-label text-[10px] font-medium text-[#61605A]">
                01 / Tantangan Awal
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2C2A]">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-[#E2E0D8] bg-white p-4">
              <p className="font-mono-label text-[10px] font-medium text-[#1F4E3D]">
                02 / Solusi yang Dibangun
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2C2A]">{project.solution}</p>
            </div>
          </div>

          {/* Features */}
          <div className="mt-4 rounded-xl border border-[#E2E0D8] bg-white p-4 sm:mt-5 sm:p-5">
            <p className="font-mono-label text-[10px] font-medium text-[#61605A]">
              03 / Fitur Utama
            </p>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#141413]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E3D]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#61605A]">
              Tech Stack:
            </span>
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#E2E0D8] bg-white px-2.5 py-1 font-mono text-[11px] text-[#141413]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Footer */}
          <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-[#E2E0D8] pt-5 sm:flex-row sm:items-center sm:gap-4">
            <p className="text-xs leading-relaxed text-[#61605A]">
              Butuh sistem dengan alur mirip ini? Bisa disesuaikan penuh dengan kebutuhan usahamu.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1F4E3D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173C2F] sm:w-auto sm:py-2.5"
            >
              Tanya Estimasi via WA
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
