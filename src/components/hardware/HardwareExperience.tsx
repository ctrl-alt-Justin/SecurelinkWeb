import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HARDWARE_CHAPTERS } from '../../data/hardwareSpecs';
import { BadgeCanvas, type BadgeChoreographyState } from './BadgeCanvas';

gsap.registerPlugin(ScrollTrigger);

const HERO_POSE: BadgeChoreographyState = {
  camX: 0, camY: 0.1, camZ: 7.2,
  rotX: 0.08, rotY: -0.3, rotZ: 0,
  posXRatio: 0.22, posY: 0, posZ: 0,
};

const easePose = gsap.parseEase('sine.inOut');

export const HardwareExperience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const dragPointerRef = useRef<{ id: number; x: number; y: number; rotX: number; rotY: number } | null>(null);
  const dragOffsetRef = useRef({ rotX: 0, rotY: 0, active: false });
  const choreoRef = useRef<BadgeChoreographyState>({ ...HERO_POSE });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const overlay = heroOverlayRef.current;
    if (!section || !overlay) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.desktop);
        const chapters = Array.from(section.querySelectorAll<HTMLElement>('[data-hardware-chapter]'));
        const poses = [
          { ...HERO_POSE, posY: isDesktop ? 0 : 0.12, rotX: 0.14, rotY: -0.96, rotZ: 0.04, camY: 0.08, camZ: isDesktop ? 6.6 : 7.4 },
          { ...HERO_POSE, posXRatio: -0.22, posY: -0.18, rotX: -0.11, rotY: 0.36, rotZ: -0.05, camY: 0.28, camZ: isDesktop ? 5.65 : 6.4 },
          { ...HERO_POSE, rotX: 0.06, rotY: -0.34, rotZ: 0.01, camY: 0.08, camZ: isDesktop ? 7.2 : 7.6 },
        ];
        const interpolate = poses.map((pose, index) => gsap.utils.interpolate(poses[index - 1] ?? HERO_POSE, pose));
        let beats: { start: number; end: number }[] = [];

        const updatePose = (trigger: ScrollTrigger) => {
          if (!beats.length) return;
          const distance = trigger.scroll() - trigger.start;
          const next = beats.findIndex(({ end }) => distance <= end);
          const index = next === -1 ? beats.length - 1 : next;
          const { start, end } = beats[index];
          const progress = gsap.utils.clamp(0, 1, (distance - start) / (end - start));
          Object.assign(choreoRef.current, interpolate[index](easePose(progress)));
        };

        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          onRefresh: (trigger) => {
            const stageHeight = overlay.offsetHeight;
            const sectionTop = section.getBoundingClientRect().top;
            let previousEnd = 0;

            // Move into position before each chapter reaches the middle of the stage.
            beats = chapters.map((chapter, index) => {
              const center = chapter.getBoundingClientRect().top - sectionTop + chapter.offsetHeight / 2;
              const start = previousEnd + stageHeight * (index === 0 ? 0.12 : 0.24);
              const end = Math.max(start + 1, center - stageHeight * 0.56);
              previousEnd = end;
              return { start, end };
            });
            updatePose(trigger);
          },
          onUpdate: updatePose,
        });

        gsap.to(overlay.children, {
          autoAlpha: 0,
          y: -16,
          stagger: 0.12,
          ease: 'sine.in',
          scrollTrigger: {
            trigger: section,
            start: () => overlay.offsetHeight * 0.08,
            end: () => overlay.offsetHeight * 0.69,
            scrub: true,
          },
        });

        chapters.forEach((chapter) => {
          const heading = chapter.querySelector('h2');
          if (!heading) return;
          gsap.fromTo(heading, { y: 17, opacity: 0.6 }, {
            y: 0,
            opacity: 1,
            ease: 'sine.out',
            scrollTrigger: { trigger: heading, start: 'top 94%', end: 'top 67%', scrub: true },
          });
        });

        return () => { Object.assign(choreoRef.current, HERO_POSE); };
      }
    );

    return () => {
      mm.revert();
      gsap.killTweensOf(dragOffsetRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0 || dragPointerRef.current) return;
    const offset = dragOffsetRef.current;
    gsap.killTweensOf(offset);
    offset.active = true;
    dragPointerRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, rotX: offset.rotX, rotY: offset.rotY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragPointerRef.current;
    if (drag?.id !== e.pointerId) return;
    dragOffsetRef.current.rotY = gsap.utils.clamp(-0.95, 0.95, drag.rotY + (e.clientX - drag.x) * 0.006);
    dragOffsetRef.current.rotX = gsap.utils.clamp(-0.48, 0.48, drag.rotX + (e.clientY - drag.y) * 0.004);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragPointerRef.current?.id !== e.pointerId) return;
    dragPointerRef.current = null;
    const offset = dragOffsetRef.current;
    offset.active = false;
    gsap.to(offset, {
      rotX: 0,
      rotY: 0,
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.55,
      ease: 'power2.out',
      overwrite: true,
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-[#08090A] text-[#F5F5F7]"
    >
      {/* Full-Bleed Sticky 3D Stage (100vw x 100vh) */}
      <div className="sticky top-0 z-10 h-screen w-full overflow-hidden select-none">
        {/* Left-Aligned Editorial Hero Column */}
        <div
          ref={heroOverlayRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-8 pb-8 pt-24 sm:pb-10 lg:px-16"
        >
          <div className="my-auto w-full text-left lg:w-[52%]">
            <div className="label-spec flex items-center gap-2 text-[#7A7D85]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
              <span>25.2 × 23.0 × 38.8 MM · LOCAL AI BADGE</span>
            </div>

            <h1 className="display-monumental mt-5 font-bold tracking-[-0.04em] text-[#F5F5F7] uppercase">
              Discreet
              <br />
              Protection.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#7A7D85] sm:text-lg">
              Local-first wearable intelligence combining on-host Faster-Whisper &amp; TagalogBERT
              with gated vocal-tone verification — calm conversations stay 100% local.
            </p>

            <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#downloads"
                className="rounded-full bg-[#F5F5F7] px-6 py-3 text-xs font-semibold text-[#08090A] transition-colors hover:bg-white"
              >
                Download Suite
              </a>
              <a
                href="#hardware"
                className="border-b border-white/25 pb-1 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#10B981]"
              >
                Explore Hardware ↓
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
            <div className="label-spec text-[#7A7D85]">
              RA 10173 &amp; RA 10627 ALIGNED · STAGE 1 LOCAL + GATED STAGE 2
            </div>
            <div className="label-spec text-[#7A7D85]">Scroll to explore ↓</div>
          </div>
        </div>

        {/* Transparent Full-Viewport 3D Canvas */}
        <div
          className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y pinch-zoom' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onLostPointerCapture={handlePointerEnd}
        >
          <BadgeCanvas choreoRef={choreoRef} dragOffsetRef={dragOffsetRef} />
        </div>
      </div>

      {/* 3 Full-Viewport Borderless Scroll Chapters gliding alongside the 3D Badge */}
      <div id="hardware" className="pointer-events-none relative z-20 -mt-[20vh] scroll-mt-24">
        {HARDWARE_CHAPTERS.map((chapter) => {
          const isRight = chapter.align === 'right';
          return (
            <div
              key={chapter.id}
              data-hardware-chapter
              className="mx-auto flex min-h-screen max-w-[1440px] items-center px-6 py-24 sm:px-10"
            >
              <div
                className={`pointer-events-auto max-w-lg ${
                  isRight ? 'ml-auto' : 'mr-auto'
                }`}
              >
                <div className="label-spec flex items-center gap-2.5 text-[#7A7D85]">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#10B981]" />
                  <span>{chapter.label}</span>
                </div>

                <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-6xl lg:leading-[0.96]">
                  {chapter.title}
                </h2>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="label-spec text-[#F5F5F7]">{chapter.specLine}</div>
                  <p className="mt-3 text-base leading-relaxed text-[#7A7D85]">{chapter.body}</p>
                  <div className="label-spec mt-5 text-[#7A7D85]">{chapter.secondarySpec}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
