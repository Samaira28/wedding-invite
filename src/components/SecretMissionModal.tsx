import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Eye, RefreshCw, Share2, Sparkles, X } from 'lucide-react';
import { SECRET_MISSIONS, SecretMission } from '../data/missionsData';

const MISSION_STORAGE_KEY = 'rahul_samaira_secret_mission_v1';

interface SavedMissionState {
  missionId: number;
  isRevealed: boolean;
  respinUsed: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  life: number;
}

function getRandomMission(excludeId?: number): SecretMission {
  const pool =
    excludeId !== undefined
      ? SECRET_MISSIONS.filter((m) => m.id !== excludeId)
      : SECRET_MISSIONS;
  return pool[Math.floor(Math.random() * pool.length)];
}

function loadSavedState(): SavedMissionState {
  try {
    const raw = localStorage.getItem(MISSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedMissionState>;
      const validMission = SECRET_MISSIONS.find((m) => m.id === parsed.missionId);
      if (validMission) {
        return {
          missionId: validMission.id,
          isRevealed: Boolean(parsed.isRevealed),
          respinUsed: Boolean(parsed.respinUsed),
        };
      }
    }
  } catch {
    // Ignore storage parse/access failures
  }
  const initial = getRandomMission();
  return {
    missionId: initial.id,
    isRevealed: false,
    respinUsed: false,
  };
}

export function SecretMissionModal() {
  const [missionState, setMissionState] = useState<SavedMissionState>(() => loadSavedState());
  const [isOpen, setIsOpen] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(missionState.isRevealed);

  const activeMission =
    SECRET_MISSIONS.find((m) => m.id === missionState.missionId) ?? SECRET_MISSIONS[0];

  // Persist mission state to localStorage
  useEffect(() => {
    revealedRef.current = missionState.isRevealed;
    try {
      localStorage.setItem(MISSION_STORAGE_KEY, JSON.stringify(missionState));
    } catch {
      // Ignore storage quota errors
    }
  }, [missionState]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Initialize metallic gold foil layer on the HTML5 canvas whenever modal opens with unrevealed mission
  const paintFoilCanvas = useCallback(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const height = Math.max(rect.height, 176);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rich metallic antique gold foil gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#B8891E');
    grad.addColorStop(0.28, '#EED47B');
    grad.addColorStop(0.52, '#C59B27');
    grad.addColorStop(0.76, '#F5E19A');
    grad.addColorStop(1, '#9E7416');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle brushed foil sheen lines
    ctx.strokeStyle = 'rgba(255, 250, 228, 0.22)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.65, height);
      ctx.stroke();
    }

    // Subtle concentric filigree rings in center
    ctx.strokeStyle = 'rgba(107, 29, 47, 0.18)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 54, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 42, 0, Math.PI * 2);
    ctx.stroke();

    // Foil prompt text
    ctx.fillStyle = '#4A101D';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SCRATCH GOLD FOIL TO REVEAL', width / 2, height / 2 - 8);
    ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(74, 16, 29, 0.8)';
    ctx.fillText('Rub with your finger or cursor', width / 2, height / 2 + 13);

    setScratchPercent(0);
  }, []);

  useEffect(() => {
    if (isOpen && !missionState.isRevealed) {
      const id = window.requestAnimationFrame(() => {
        paintFoilCanvas();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [isOpen, missionState.isRevealed, missionState.missionId, paintFoilCanvas]);

  // Celebratory gold confetti burst on reveal
  const triggerConfettiBurst = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    setShowConfetti(true);
    window.requestAnimationFrame(() => {
      const canvas = confettiCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      const colors = ['#F5E19A', '#E5C76B', '#C59B27', '#FDFBF7', '#FADADD'];
      const pieces: ConfettiPiece[] = Array.from({ length: 48 }, () => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 3 + Math.random() * 5.5;
        return {
          x: canvas.width / 2 + (Math.random() - 0.5) * 80,
          y: canvas.height * 0.52,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: 4 + Math.random() * 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          life: 1,
        };
      });

      let frameId = 0;
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let anyAlive = false;

        for (const p of pieces) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.16;
          p.rotation += p.vRot;
          p.life -= 0.016;
          if (p.life <= 0) continue;
          anyAlive = true;

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
          ctx.restore();
        }

        if (anyAlive) {
          frameId = window.requestAnimationFrame(tick);
        } else {
          setShowConfetti(false);
        }
      };

      frameId = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(frameId);
    });
  }, []);

  const revealMission = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setMissionState((prev) => ({ ...prev, isRevealed: true }));
    triggerConfettiBurst();
  }, [triggerConfettiBurst]);

  const computeClearedRatio = () => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return 0;
    const imageData = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let totalSampled = 0;

    // Sample every 16th pixel for fast, accurate coverage detection
    for (let i = 3; i < imageData.length; i += 64) {
      totalSampled += 1;
      if (imageData[i] < 40) {
        cleared += 1;
      }
    }
    return totalSampled > 0 ? cleared / totalSampled : 0;
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = { x, y };
  };

  const checkThresholdAndReveal = () => {
    if (revealedRef.current) return;
    const ratio = computeClearedRatio();
    const pct = Math.min(100, Math.round(ratio * 100));
    setScratchPercent(pct);
    if (ratio >= 0.45) {
      revealMission();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealedRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkThresholdAndReveal();
  };

  const handleRespin = () => {
    if (missionState.respinUsed) return;
    const nextMission = getRandomMission(missionState.missionId);
    revealedRef.current = false;
    setShowConfetti(false);
    setCopiedFeedback(false);
    setMissionState({
      missionId: nextMission.id,
      isRevealed: false,
      respinUsed: true,
    });
  };

  const handleShareMission = async () => {
    const shareText = `I got Secret Mission #${activeMission.id} for Rahul & Samaira's Wedding!\n\n${activeMission.title}: ${activeMission.description}`;

    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedFeedback(true);
    window.setTimeout(() => setCopiedFeedback(false), 2600);

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Rahul & Samaira — Secret Mission #${activeMission.id}`,
          text: shareText,
        });
      } catch {
        // Ignore user-cancelled native share dialog
      }
    }
  };

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  return (
    <>
      {/* Inline Celebration Lucky Draw CTA Section (between Wardrobe Guide and Wall of Blessings) */}
      <section
        aria-labelledby="wedding-dare-heading"
        className="relative overflow-hidden bg-[#6B1D2F] text-[#FDFBF7] border border-[#C59B27]/55 rounded-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(107,29,47,0.12)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="max-w-md">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E5C76B]">
              Celebration Lucky Draw
            </p>
            <h2
              id="wedding-dare-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#FDFBF7] mt-1"
            >
              Wedding Celebration Dare
            </h2>
            <p className="mt-1.5 text-sm text-[#F5EFE6]/85 leading-relaxed">
              Every guest gets one playful surprise task for Rahul &amp; Samaira’s celebrations—scratch the gold foil to unlock yours.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#C59B27] via-[#E5C76B] to-[#C59B27] text-[#2A1B1E] text-sm font-semibold border border-[#FDFBF7]/45 shadow-md hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDFBF7]"
          >
            <span aria-hidden="true">🎁</span>
            <span>
              {missionState.isRevealed
                ? 'View Your Wedding Dare'
                : 'Draw Your Wedding Dare'}
            </span>
          </button>
        </div>
      </section>

      {/* Dismissible Royal Scratch-Card Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="secret-mission-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-6 bg-[#2A1B1E]/65 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-[#6B1D2F] text-[#FDFBF7] border-2 border-[#C59B27] shadow-[0_24px_60px_rgba(24,8,12,0.55)] overflow-hidden p-5 sm:p-7">
            {/* Subtle Mandala Filigree Corner Ornaments */}
            <svg
              viewBox="0 0 80 80"
              fill="none"
              className="pointer-events-none absolute top-0 left-0 w-16 h-16 opacity-35"
              aria-hidden="true"
            >
              <path d="M0 44C24 44 44 24 44 0" stroke="#E5C76B" strokeWidth="1.2" />
              <path d="M0 28C16 28 28 16 28 0" stroke="#E5C76B" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="14" cy="14" r="3" fill="#E5C76B" />
            </svg>
            <svg
              viewBox="0 0 80 80"
              fill="none"
              className="pointer-events-none absolute bottom-0 right-0 w-16 h-16 opacity-35 rotate-180"
              aria-hidden="true"
            >
              <path d="M0 44C24 44 44 24 44 0" stroke="#E5C76B" strokeWidth="1.2" />
              <path d="M0 28C16 28 28 16 28 0" stroke="#E5C76B" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="14" cy="14" r="3" fill="#E5C76B" />
            </svg>

            {/* Celebratory Gold Confetti Canvas Overlay */}
            {showConfetti && (
              <canvas
                ref={confettiCanvasRef}
                className="pointer-events-none absolute inset-0 w-full h-full z-20"
                aria-hidden="true"
              />
            )}

            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close secret mission modal"
              className="absolute top-3.5 right-3.5 z-30 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#F5EFE6]/85 hover:text-[#FDFBF7] hover:bg-[#FDFBF7]/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5C76B]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="relative z-10 text-center pr-6 pl-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E5C76B]">
                Lucky Draw · Rahul &amp; Samaira
              </p>
              <h2
                id="secret-mission-title"
                className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#FDFBF7] mt-1"
              >
                Your Secret Wedding Mission
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#F5EFE6]/85 leading-relaxed">
                {missionState.isRevealed
                  ? 'Your official wedding challenge is locked in. Complete it during the celebrations!'
                  : 'Scratch off the gold foil below to unlock your personal mission for the wedding.'}
              </p>
            </div>

            {/* Center Mission Box + HTML5 Gold Foil Scratch Canvas */}
            <div className="relative z-10 mt-5 rounded-xl border border-[#E5C76B]/60 bg-[#FDFBF7] text-[#2A1B1E] min-h-[188px] overflow-hidden shadow-inner flex flex-col justify-center p-5 text-center">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7214]">
                  Secret Mission #{activeMission.id}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#6B1D2F]">
                  {activeMission.title}
                </h3>
                <p className="text-sm text-[#4B363A] leading-relaxed">
                  {activeMission.description}
                </p>
              </div>

              {/* Interactive Metallic Gold Foil Overlay */}
              {!missionState.isRevealed && (
                <canvas
                  ref={scratchCanvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{ touchAction: 'none' }}
                  aria-label="Scratchable gold foil surface covering your secret mission"
                  className="absolute inset-0 w-full h-full cursor-crosshair select-none rounded-xl"
                />
              )}
            </div>

            {/* Pre-Reveal Accessibility Fallback OR Post-Reveal Actions */}
            {!missionState.isRevealed ? (
              <div className="relative z-10 mt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-[#E5C76B] tabular-nums">
                  {scratchPercent > 0 ? `${scratchPercent}% scratched` : 'Scratch to unlock'}
                </span>
                <button
                  type="button"
                  onClick={revealMission}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FDFBF7]/15 border border-[#E5C76B]/55 text-xs font-medium text-[#FDFBF7] hover:bg-[#FDFBF7]/25 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E5C76B]"
                >
                  <Eye className="w-4 h-4 text-[#E5C76B]" />
                  <span>Tap to Reveal</span>
                </button>
              </div>
            ) : (
              <div className="relative z-10 mt-5 space-y-3">
                {copiedFeedback && (
                  <p
                    role="status"
                    className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5E19A]"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Mission copied! Ready to share with friends &amp; family.</span>
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleShareMission}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5C76B]/65 bg-[#4A101D] text-[#FDFBF7] text-xs sm:text-sm font-medium hover:bg-[#3A0B15] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E5C76B]"
                  >
                    <Share2 className="w-4 h-4 text-[#E5C76B] shrink-0" />
                    <span>Save Screenshot / Share Mission</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C59B27] via-[#E5C76B] to-[#C59B27] text-[#2A1B1E] text-xs sm:text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FDFBF7]"
                  >
                    <Sparkles className="w-4 h-4 text-[#6B1D2F] shrink-0" />
                    <span>Got It, Challenge Accepted!</span>
                  </button>
                </div>

                {!missionState.respinUsed && (
                  <div className="pt-1 flex justify-center">
                    <button
                      type="button"
                      onClick={handleRespin}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 text-xs text-[#E5C76B]/90 hover:text-[#FDFBF7] underline underline-offset-4 decoration-[#E5C76B]/45 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E5C76B]"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Re-spin (1 left)</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
