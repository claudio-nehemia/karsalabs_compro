import React, { useState } from 'react';

export default function ProjectVisual({ project, tall = false }) {
  const { id, preview, image, title, status, screenshot, screenshotFit, screenshotType } = project;
  const realScreenshotPath = screenshot || (status === 'live' ? `/screenshots/${id}.png` : null);
  const [imgFailed, setImgFailed] = useState(false);
  const [detectedPortrait, setDetectedPortrait] = useState(screenshotType === 'mobile');

  const heightClass = tall ? 'h-64 sm:h-80' : 'h-52 sm:h-60';
  const objPos = screenshotFit === 'top' ? 'object-top' : 'object-center';

  const handleImgLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalHeight > naturalWidth * 1.15) {
      setDetectedPortrait(true);
    }
  };

  // 1A. Real MOBILE / PORTRAIT screenshot -> Sleek centered smartphone showcase on editorial stage
  if (realScreenshotPath && !imgFailed && detectedPortrait) {
    return (
      <div
        className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-lg border border-[#DCDAD1] bg-gradient-to-b from-[#ECEAE3] to-[#E2DFD6] px-4 py-3`}
      >
        <span className="absolute right-3 top-2.5 rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#1F4E3D] backdrop-blur-sm">
          ● Mobile App
        </span>
        {/* Phone Bezel Frame */}
        <div className="relative flex h-full max-h-[215px] sm:max-h-[245px] aspect-[9/19.2] flex-col overflow-hidden rounded-[22px] border-[4px] border-[#1C1C1A] bg-[#141413] shadow-[0_16px_32px_rgba(20,20,19,0.22)] transition-transform duration-300 group-hover:-translate-y-1">
          {/* Dynamic island / speaker pill */}
          <div className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#1C1C1A]/80" />
          <img
            src={realScreenshotPath}
            alt={`Tampilan aplikasi mobile ${title}`}
            onError={() => setImgFailed(true)}
            onLoad={handleImgLoad}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  // 1B. Real WEB / LANDSCAPE screenshot -> Clean browser window frame
  if (realScreenshotPath && !imgFailed) {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-lg border border-[#DCDAD1] bg-[#ECEAE3]`}
      >
        <div className="flex items-center justify-between border-b border-[#DCDAD1] bg-[#F5F4EF] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D1CFC6]" />
            <span className="h-2 w-2 rounded-full bg-[#D1CFC6]" />
            <span className="h-2 w-2 rounded-full bg-[#D1CFC6]" />
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#1F4E3D]">
            ● Screenshot Asli
          </span>
        </div>
        <img
          src={realScreenshotPath}
          alt={`Screenshot asli ${title}`}
          onError={() => setImgFailed(true)}
          onLoad={handleImgLoad}
          className={`h-[calc(100%-26px)] w-full object-cover ${objPos} transition-transform duration-500 group-hover:scale-[1.03]`}
          loading="lazy"
        />
      </div>
    );
  }

  // 2. Editorial concept photo (e.g. Coffee Shop)
  if (preview?.kind === 'image' && image) {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-lg border border-[#E2E0D8] bg-[#ECEAE3]`}
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    );
  }

  // 3. Crisp HTML/CSS phone mockup for Booking Concept
  if (preview?.kind === 'booking-phone') {
    return (
      <div
        className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-lg border border-[#2B2B28] bg-[#141413] px-3 pt-3 sm:px-4 sm:pt-4`}
      >
        <div className="w-full max-w-[224px] translate-y-2 rounded-t-2xl border-x-4 border-t-4 border-[#2C2C2A] bg-white p-3 text-[#141413] shadow-2xl transition-transform duration-300 group-hover:translate-y-0 sm:p-3.5">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#E2E0D8]" />
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-bold leading-tight">
                Rupa Barbershop
              </p>
              <p className="text-[10px] text-[#6B6A64]">Pilih jam (30 detik)</p>
            </div>
            <span className="shrink-0 rounded bg-[#E5EFEA] px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#1F4E3D]">
              BUKA
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1 font-mono text-[10px] sm:mt-2.5 sm:gap-1.5">
            <div className="rounded border border-[#E2E0D8] bg-[#F7F7F5] py-1 text-center text-[#B4B3AC] line-through">
              10:00
            </div>
            <div className="rounded border border-[#E2E0D8] py-1 text-center">11:30</div>
            <div className="rounded border border-[#1F4E3D] bg-[#1F4E3D] py-1 text-center font-medium text-white">
              14:30
            </div>
            <div className="rounded border border-[#E2E0D8] py-1 text-center">16:00</div>
            <div className="rounded border border-[#E2E0D8] py-1 text-center">17:30</div>
            <div className="rounded border border-[#E2E0D8] py-1 text-center">19:00</div>
          </div>
          <div className="mt-2 rounded-md bg-[#141413] py-1.5 text-center text-[10px] font-semibold text-white sm:mt-2.5">
            Konfirmasi Jadwal →
          </div>
        </div>
      </div>
    );
  }

  const fallbackHeightClass = tall ? 'min-h-[210px] sm:h-72' : 'min-h-[196px] sm:h-60';

  // 4. Clean engineered UI fallback preview (fully fluid on mobile 320px+)
  return (
    <div
      className={`relative flex ${fallbackHeightClass} w-full flex-col justify-between overflow-hidden rounded-lg border border-[#E2E0D8] bg-[#F0EFE9] p-3 sm:p-4`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-[#DFDDD4] pb-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#D1CFC6]" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#D1CFC6]" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#D1CFC6]" />
          <span className="ml-1 truncate font-mono text-[9.5px] tracking-wider text-[#61605A] sm:ml-2 sm:text-[10px]">
            {preview?.badge || 'SYSTEM'}
          </span>
        </div>
        <div className="flex shrink-0 items-baseline gap-1.5">
          <span className="hidden font-mono text-[10px] text-[#61605A] sm:inline">
            {preview?.metricLabel}
          </span>
          <span className="rounded bg-[#E5EFEA] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#1F4E3D] sm:text-[10px]">
            {preview?.metricValue}
          </span>
        </div>
      </div>

      <div className="mt-2 flex flex-1 flex-col justify-center gap-1.5 sm:mt-2.5 sm:gap-2">
        {(preview?.rows || []).map((row, idx) => (
          <div
            key={idx}
            className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-[#E4E2DA] bg-white px-2.5 py-1.5 text-[11px] shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition-transform duration-200 group-hover:translate-x-0.5 sm:px-3 sm:py-2 sm:text-xs"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 font-mono text-[9.5px] font-medium text-[#1F4E3D] sm:text-[10px]">
                {row.time}
              </span>
              <span className="truncate font-medium text-[#141413]">{row.title}</span>
            </div>
            <span className="shrink-0 rounded-full bg-[#F5F4EF] px-2 py-0.5 font-mono text-[9px] text-[#61605A] sm:text-[9.5px]">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
