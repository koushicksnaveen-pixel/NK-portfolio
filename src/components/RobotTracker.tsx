import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const OUTER_TICKS = Array.from({ length: 60 }, (_, idx) => idx);
const REACTOR_VANES = Array.from({ length: 6 }, (_, idx) => idx);
const PRIMARY_FEATHERS = [0, 1, 2, 3, 4, 5];
const COVERT_FEATHERS = [0, 1, 2, 3];
const SCAPULAR_FEATHERS = [0, 1];
const HIP_FEATHERS = [0, 1];

interface BeamSpark {
  progress: number;
  speed: number;
  size: number;
}

interface FlightWakeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  isAccent: boolean;
}

interface RibbonPoint {
  x: number;
  y: number;
}

/**
 * Compact, high-feature full-body aerodynamic sentinel that flies smoothly across
 * the viewport following cursor movement with spring-damped flight physics,
 * aerodynamic banking, twin jet-boot thrusters, multi-tier cursor-reactive feathers,
 * bright tracking eyes, and a live photonic guide beam + contrail canvas.
 */
export function RobotTracker() {
  const { theme, robotStyle, beamEnabled, robotVisible, flightFollow } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const themeRef = useRef(theme);
  const beamEnabledRef = useRef(beamEnabled);
  const styleRef = useRef(robotStyle);
  const flightFollowRef = useRef(flightFollow);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    beamEnabledRef.current = beamEnabled;
  }, [beamEnabled]);

  useEffect(() => {
    styleRef.current = robotStyle;
  }, [robotStyle]);

  useEffect(() => {
    flightFollowRef.current = flightFollow;
  }, [flightFollow]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const beamCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const flightBodyRef = useRef<SVGGElement | null>(null);
  const upperBodyRef = useRef<SVGGElement | null>(null);
  const upperLeanRef = useRef<SVGGElement | null>(null);
  const outerRingRef = useRef<SVGGElement | null>(null);
  const innerRingRef = useRef<SVGGElement | null>(null);
  const droneOrbitRef = useRef<SVGGElement | null>(null);

  const leftLegRef = useRef<SVGGElement | null>(null);
  const rightLegRef = useRef<SVGGElement | null>(null);
  const leftBootPlumeRef = useRef<SVGPathElement | null>(null);
  const rightBootPlumeRef = useRef<SVGPathElement | null>(null);
  const flightHaloRef = useRef<SVGEllipseElement | null>(null);
  const flightPulseRef = useRef<SVGCircleElement | null>(null);

  const leftWingGroupRef = useRef<SVGGElement | null>(null);
  const rightWingGroupRef = useRef<SVGGElement | null>(null);
  const leftPrimaryFeatherRefs = useRef<(SVGGElement | null)[]>([]);
  const rightPrimaryFeatherRefs = useRef<(SVGGElement | null)[]>([]);
  const leftCovertFeatherRefs = useRef<(SVGGElement | null)[]>([]);
  const rightCovertFeatherRefs = useRef<(SVGGElement | null)[]>([]);
  const leftScapularRefs = useRef<(SVGGElement | null)[]>([]);
  const rightScapularRefs = useRef<(SVGGElement | null)[]>([]);
  const leftHipWingRef = useRef<SVGGElement | null>(null);
  const rightHipWingRef = useRef<SVGGElement | null>(null);
  const leftHipFeatherRefs = useRef<(SVGGElement | null)[]>([]);
  const rightHipFeatherRefs = useRef<(SVGGElement | null)[]>([]);
  const leftCollarFeatherRef = useRef<SVGGElement | null>(null);
  const rightCollarFeatherRef = useRef<SVGGElement | null>(null);

  const conduitLeftRef = useRef<SVGPathElement | null>(null);
  const conduitRightRef = useRef<SVGPathElement | null>(null);
  const legConduitLeftRef = useRef<SVGPathElement | null>(null);
  const legConduitRightRef = useRef<SVGPathElement | null>(null);

  const reactorTurbineRef = useRef<SVGGElement | null>(null);
  const reactorRingRef = useRef<SVGCircleElement | null>(null);
  const reactorCoreRef = useRef<SVGPolygonElement | null>(null);
  const chestPulseRingRef = useRef<SVGCircleElement | null>(null);

  const headGroupRef = useRef<SVGGElement | null>(null);
  const pupilsGroupRef = useRef<SVGGElement | null>(null);
  const leftEyeGroupRef = useRef<SVGGElement | null>(null);
  const rightEyeGroupRef = useRef<SVGGElement | null>(null);
  const visorScanRef = useRef<SVGLineElement | null>(null);

  const shoulderArmRef = useRef<SVGGElement | null>(null);
  const forearmGroupRef = useRef<SVGGElement | null>(null);
  const wristGyroRef = useRef<SVGCircleElement | null>(null);
  const pulseRingRef = useRef<SVGCircleElement | null>(null);

  const offArmRef = useRef<SVGGElement | null>(null);
  const offForearmRef = useRef<SVGGElement | null>(null);

  const pointerPos = useRef({ x: 520, y: 320, active: false });
  const pointerVel = useRef(0);
  const lastPointer = useRef({ x: 520, y: 320 });
  const flyPos = useRef({ x: 0, y: 0, initialized: false });
  const flyVel = useRef({ x: 0, y: 0 });
  const currentBankDeg = useRef(0);
  const currentShoulderWorldDeg = useRef(114);
  const currentElbowWorldDeg = useRef(98);
  const currentTorsoLean = useRef(0);
  const currentHeadTilt = useRef(0);
  const currentHeadShift = useRef({ x: 0, y: 0 });
  const currentPupil = useRef({ x: 0, y: 0 });
  const currentWingSpread = useRef(10);
  const currentWingFollow = useRef({ x: 0, y: 0 });
  const clickPulse = useRef(0);
  const clickOrigin = useRef({ x: 0, y: 0 });
  const sparksRef = useRef<BeamSpark[]>([]);
  const wakeRef = useRef<FlightWakeParticle[]>([]);
  const ribbonRef = useRef<RibbonPoint[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!robotVisible || !finePointer || shouldReduceMotion) return;

    const canvas = beamCanvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (!flyPos.current.initialized) {
      flyPos.current = {
        x: Math.max(150, window.innerWidth - 175),
        y: Math.max(160, window.innerHeight - 235),
        initialized: true,
      };
    }

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const dx = event.clientX - lastPointer.current.x;
      const dy = event.clientY - lastPointer.current.y;
      const speed = Math.min(50, Math.hypot(dx, dy));
      pointerVel.current = Math.max(pointerVel.current, speed);
      lastPointer.current = { x: event.clientX, y: event.clientY };
      pointerPos.current = {
        x: event.clientX,
        y: event.clientY,
        active: true,
      };
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      clickPulse.current = 1;
      clickOrigin.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerLeave = () => {
      pointerPos.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;
    let time = 0;
    let outerAngle = 0;
    let innerAngle = 0;
    let turbineAngle = 0;
    let droneAngle = 0;

    const animate = () => {
      if (!document.hidden && containerRef.current) {
        pointerVel.current *= 0.92;
        const energyBoost = Math.min(1, pointerVel.current / 22);

        const vw = Math.max(window.innerWidth, 1);
        const vh = Math.max(window.innerHeight, 1);

        const isFollowing = flightFollowRef.current;
        const pointerActive = pointerPos.current.active;

        // Spring-damped aerodynamic flight target beside cursor, or normal docked spot when flightFollow is off
        let targetX: number;
        let targetY: number;

        if (isFollowing && pointerActive) {
          const standoffX = pointerPos.current.x > vw - 290 ? -158 : 158;
          const standoffY = pointerPos.current.y > vh - 210 ? -105 : 74;
          targetX = Math.max(125, Math.min(vw - 125, pointerPos.current.x + standoffX));
          targetY = Math.max(130, Math.min(vh - 145, pointerPos.current.y + standoffY));
        } else if (!isFollowing) {
          // Normal resting station in lower-right corner while eyes keep tracking the cursor
          targetX = Math.max(150, vw - 178);
          targetY = Math.max(160, vh - 225) + Math.sin(time * 0.85) * 3;
        } else {
          // Graceful idle hover patrol when pointer has not entered yet
          targetX = vw - 178 + Math.cos(time * 0.45) * 20;
          targetY = vh - 225 + Math.sin(time * 0.9) * 12;
        }

        flyVel.current.x = (flyVel.current.x + (targetX - flyPos.current.x) * 0.024) * 0.84;
        flyVel.current.y = (flyVel.current.y + (targetY - flyPos.current.y) * 0.024) * 0.84;
        flyPos.current.x += flyVel.current.x;
        flyPos.current.y += flyVel.current.y;

        const flySpeed = Math.hypot(flyVel.current.x, flyVel.current.y);
        const flightBoost = isFollowing ? Math.min(1, flySpeed / 14) : Math.min(0.45, flySpeed / 22);
        const totalActivity = isFollowing
          ? Math.max(energyBoost, flightBoost)
          : Math.min(0.35, flySpeed / 18);

        time += 0.022 + totalActivity * 0.014;
        outerAngle += 0.16 + totalActivity * 0.5;
        innerAngle -= 0.28 + totalActivity * 0.72;
        turbineAngle += 1.0 + totalActivity * 2.6;
        droneAngle += 0.5 + totalActivity * 0.9;

        const elW = containerRef.current.offsetWidth || 260;
        const elH = containerRef.current.offsetHeight || 290;
        const translateX = flyPos.current.x - elW * 0.5;
        const translateY = flyPos.current.y - elH * 0.5;
        containerRef.current.style.transform = `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0)`;

        const rect = containerRef.current.getBoundingClientRect();
        // ViewBox is -260 -280 520 580, aspect-[520/580] keeps scaleX === scaleY
        const scale = rect.width / 520;
        const svgToScreenX = (vx: number) => rect.left + (vx + 260) * scale;
        const svgToScreenY = (vy: number) => rect.top + (vy + 280) * scale;

        // Aerodynamic Flight Banking Tilt around SVG (0, 0)
        const desiredBank = isFollowing
          ? Math.max(-17, Math.min(17, flyVel.current.x * 1.35))
          : Math.max(-8, Math.min(8, flyVel.current.x * 0.75));
        currentBankDeg.current += (desiredBank - currentBankDeg.current) * 0.1;
        const bankDeg = currentBankDeg.current;
        const bankRad = (bankDeg * Math.PI) / 180;
        const cosB = Math.cos(bankRad);
        const sinB = Math.sin(bankRad);

        // Upper-body breathing & cursor-responsive torso lean around waist (0, 12)
        const floatY = Math.sin(time * 1.15) * (isFollowing ? 4.2 : 2.6);
        const robotCenterScreenX = svgToScreenX(0);
        const horizontalBias = (pointerPos.current.x - robotCenterScreenX) / vw;
        const targetLean =
          isFollowing && pointerActive
            ? Math.max(-5.5, Math.min(5.5, horizontalBias * 8.5))
            : isFollowing
              ? Math.sin(time * 0.5) * 1.4
              : 0;
        currentTorsoLean.current += (targetLean - currentTorsoLean.current) * 0.08;

        const leanDeg = currentTorsoLean.current;
        const leanRad = (leanDeg * Math.PI) / 180;
        const cosL = Math.cos(leanRad);
        const sinL = Math.sin(leanRad);
        const totalBodyDeg = bankDeg + leanDeg;

        // Helper mapping local point inside upperLeanRef -> root SVG coords
        const upperToSvg = (lx: number, ly: number) => {
          const fx = lx * cosL - ly * sinL;
          const fy = 12 + floatY + lx * sinL + ly * cosL;
          return {
            x: fx * cosB - fy * sinB,
            y: fx * sinB + fy * cosB,
          };
        };

        // Helper mapping point inside flightBodyRef -> root SVG coords
        const flightToSvg = (fx: number, fy: number) => ({
          x: fx * cosB - fy * sinB,
          y: fx * sinB + fy * cosB,
        });

        const bankArmBias = Math.max(-16, Math.min(20, -flyVel.current.x * 1.35));

        // Heroic Iron Man flight balance stance when flying, composed guard stance when docked
        const desiredShoulderWorld = isFollowing
          ? 116 + bankArmBias + totalActivity * 8
          : 102 + Math.sin(time * 0.9) * 1.2;
        const deltaShoulder =
          ((desiredShoulderWorld - currentShoulderWorldDeg.current + 540) % 360) - 180;
        currentShoulderWorldDeg.current += deltaShoulder * 0.14;

        const targetElbowWorld = isFollowing
          ? 100 + bankArmBias * 0.8 + Math.sin(time * 1.6) * 2.5
          : 86 + Math.cos(time * 1.0) * 1.8;
        const deltaElbow = ((targetElbowWorld - currentElbowWorldDeg.current + 540) % 360) - 180;
        currentElbowWorldDeg.current += deltaElbow * 0.16;

        const elbowAimDeg = currentElbowWorldDeg.current;
        const forearmCorrection =
          ((elbowAimDeg - currentShoulderWorldDeg.current + 540) % 360) - 180;

        // Expressive Head & Wide-Range Eye Tracking (head origin at local 0, -148)
        const headSvg = upperToSvg(0, -148);
        const headScreenX = svgToScreenX(headSvg.x);
        const headScreenY = svgToScreenY(headSvg.y);
        const hdx = pointerPos.current.x - headScreenX;
        const hdy = pointerPos.current.y - headScreenY;
        const hDist = Math.max(Math.hypot(hdx, hdy), 1);

        // When flightFollow is off, keep head upright & composed so ONLY the eyes track the cursor
        const targetHeadTilt =
          isFollowing && pointerActive
            ? Math.max(-16, Math.min(16, (hdx / vw) * 32))
            : isFollowing
              ? Math.sin(time * 0.6) * 2.5
              : 0;
        currentHeadTilt.current += (targetHeadTilt - currentHeadTilt.current) * 0.11;

        const targetShiftX =
          isFollowing && pointerActive ? Math.max(-4.5, Math.min(4.5, (hdx / vw) * 9)) : 0;
        const targetShiftY =
          isFollowing && pointerActive ? Math.max(-3.5, Math.min(3.5, (hdy / vh) * 7)) : 0;
        currentHeadShift.current.x += (targetShiftX - currentHeadShift.current.x) * 0.12;
        currentHeadShift.current.y += (targetShiftY - currentHeadShift.current.y) * 0.12;

        // Eye iris tracking always follows the cursor, even when docked in Eyes-Only mode
        const targetPupilX = pointerActive
          ? (hdx / hDist) * 5.6
          : Math.sin(time * 0.85) * 2.4;
        const targetPupilY = pointerActive
          ? (hdy / hDist) * 2.8
          : Math.cos(time * 0.65) * 0.9;
        currentPupil.current.x += (targetPupilX - currentPupil.current.x) * 0.22;
        currentPupil.current.y += (targetPupilY - currentPupil.current.y) * 0.22;

        // Full Feather Array Flight Wing-Beat + Cursor Banking
        const activeSpread = isFollowing ? (pointerActive ? 14 : 6) : 2;
        const targetWingSpread = isFollowing
          ? activeSpread + totalActivity * 20 + clickPulse.current * 16
          : activeSpread + Math.min(8, flySpeed * 0.55);
        currentWingSpread.current += (targetWingSpread - currentWingSpread.current) * 0.11;

        const targetFollowX =
          isFollowing && pointerActive ? Math.max(-1, Math.min(1, hdx / (vw * 0.5))) : 0;
        const targetFollowY =
          isFollowing && pointerActive ? Math.max(-1, Math.min(1, hdy / (vh * 0.5))) : 0;
        currentWingFollow.current.x += (targetFollowX - currentWingFollow.current.x) * 0.1;
        currentWingFollow.current.y += (targetFollowY - currentWingFollow.current.y) * 0.1;

        if (flightBodyRef.current) {
          flightBodyRef.current.setAttribute('transform', `rotate(${bankDeg.toFixed(2)})`);
        }

        if (upperBodyRef.current) {
          upperBodyRef.current.setAttribute(
            'transform',
            `translate(0, ${(12 + floatY).toFixed(2)})`,
          );
        }

        if (upperLeanRef.current) {
          upperLeanRef.current.setAttribute('transform', `rotate(${leanDeg.toFixed(2)})`);
        }

        if (outerRingRef.current) {
          outerRingRef.current.setAttribute('transform', `rotate(${outerAngle.toFixed(2)})`);
        }

        if (innerRingRef.current) {
          innerRingRef.current.setAttribute('transform', `rotate(${innerAngle.toFixed(2)})`);
        }

        if (droneOrbitRef.current) {
          droneOrbitRef.current.setAttribute('transform', `rotate(${droneAngle.toFixed(2)})`);
        }

        // Dynamic Flight Leg Sweep & Twin Jet-Boot Thruster Plumes
        const legTrail = isFollowing
          ? Math.max(-12, Math.min(12, -flyVel.current.x * 0.85))
          : Math.max(-7, Math.min(7, -flyVel.current.x * 0.45));
        const hoverTuck = Math.sin(time * 1.4) * (isFollowing ? 2.2 : 0.7);
        if (leftLegRef.current) {
          leftLegRef.current.setAttribute(
            'transform',
            `translate(-24, 40) rotate(${(legTrail - (isFollowing ? 4 : 1.5) + hoverTuck).toFixed(2)}) translate(24, -40)`,
          );
        }
        if (rightLegRef.current) {
          rightLegRef.current.setAttribute(
            'transform',
            `translate(24, 40) rotate(${(legTrail + (isFollowing ? 6 : 1.5) - hoverTuck).toFixed(2)}) translate(-24, -40)`,
          );
        }

        const plumeScaleY = isFollowing
          ? 0.85 + Math.sin(time * 6.5) * 0.14 + totalActivity * 0.72
          : (flySpeed > 0.8 ? 0.72 : 0.44) + Math.sin(time * 4.5) * 0.08;
        if (leftBootPlumeRef.current) {
          leftBootPlumeRef.current.setAttribute(
            'transform',
            `translate(-46, 258) scale(1, ${plumeScaleY.toFixed(2)})`,
          );
        }
        if (rightBootPlumeRef.current) {
          rightBootPlumeRef.current.setAttribute(
            'transform',
            `translate(42, 261) scale(1, ${(plumeScaleY * 0.96).toFixed(2)})`,
          );
        }

        if (flightHaloRef.current) {
          const haloPulse = (isFollowing ? 0.32 : 0.2) + totalActivity * 0.24 + Math.sin(time * 2.4) * 0.06;
          flightHaloRef.current.setAttribute('opacity', haloPulse.toFixed(2));
        }

        // Mark 85 Back Nano-Wing Thruster Blades: deploy UP-and-OUT in flight, fold neatly behind back when docked
        const wingFlap = isFollowing
          ? Math.sin(time * (2.2 + totalActivity * 1.5)) * (3.5 + totalActivity * 4)
          : Math.sin(time * 1.2) * 1.0;
        const pitchFollow = currentWingFollow.current.y * 8;
        const bankFollow = currentWingFollow.current.x * 7;
        const deployRatio = Math.min(1, Math.max(0, (currentWingSpread.current - 2) / 28));

        if (leftWingGroupRef.current) {
          const leftWingAngle = isFollowing
            ? -wingFlap + deployRatio * 14 + pitchFollow - bankFollow * 0.45
            : -48 + deployRatio * 42;
          leftWingGroupRef.current.setAttribute(
            'transform',
            `translate(-40, -74) rotate(${leftWingAngle.toFixed(2)})`,
          );
        }
        if (rightWingGroupRef.current) {
          const rightWingAngle = isFollowing
            ? wingFlap - deployRatio * 14 - pitchFollow - bankFollow * 0.45
            : 48 - deployRatio * 42;
          rightWingGroupRef.current.setAttribute(
            'transform',
            `translate(40, -74) rotate(${rightWingAngle.toFixed(2)})`,
          );
        }

        PRIMARY_FEATHERS.forEach((idx) => {
          const leftF = leftPrimaryFeatherRefs.current[idx];
          const rightF = rightPrimaryFeatherRefs.current[idx];
          const baseFan = isFollowing
            ? 24 - idx * 10.5 + deployRatio * (12 - idx * 2)
            : -4 - idx * 4.5;
          const wave = Math.sin(time * 2.4 - idx * 0.5) * (isFollowing ? 1.8 + totalActivity * 2.2 : 0.6);
          const cursorFollowSweep = currentWingFollow.current.y * (2.5 + idx * 0.8);
          if (leftF) {
            leftF.setAttribute(
              'transform',
              `rotate(${(baseFan - wave + cursorFollowSweep).toFixed(2)})`,
            );
          }
          if (rightF) {
            rightF.setAttribute(
              'transform',
              `rotate(${(-baseFan + wave - cursorFollowSweep).toFixed(2)})`,
            );
          }
        });

        COVERT_FEATHERS.forEach((idx) => {
          const leftC = leftCovertFeatherRefs.current[idx];
          const rightC = rightCovertFeatherRefs.current[idx];
          const baseFan = isFollowing
            ? 14 - idx * 11 + deployRatio * 8
            : -8 - idx * 4.5;
          const wave = Math.sin(time * 2.6 - idx * 0.55 + 0.4) * (isFollowing ? 1.5 : 0.5);
          if (leftC) {
            leftC.setAttribute('transform', `rotate(${(baseFan - wave).toFixed(2)})`);
          }
          if (rightC) {
            rightC.setAttribute('transform', `rotate(${(-baseFan + wave).toFixed(2)})`);
          }
        });

        SCAPULAR_FEATHERS.forEach((idx) => {
          const leftS = leftScapularRefs.current[idx];
          const rightS = rightScapularRefs.current[idx];
          const baseAngle = (isFollowing ? 10 : -12) - idx * 12 + deployRatio * 10;
          const shimmer = Math.sin(time * 2.4 + idx * 0.7) * 1.1;
          if (leftS) {
            leftS.setAttribute('transform', `rotate(${(baseAngle - shimmer).toFixed(2)})`);
          }
          if (rightS) {
            rightS.setAttribute('transform', `rotate(${(-baseAngle + shimmer).toFixed(2)})`);
          }
        });

        if (leftHipWingRef.current) {
          const hipFollowL = -currentWingFollow.current.x * 6 + currentWingFollow.current.y * 4;
          leftHipWingRef.current.setAttribute(
            'transform',
            `translate(-36, 22) rotate(${(hipFollowL - deployRatio * 14).toFixed(2)})`,
          );
        }
        if (rightHipWingRef.current) {
          const hipFollowR = -currentWingFollow.current.x * 6 - currentWingFollow.current.y * 4;
          rightHipWingRef.current.setAttribute(
            'transform',
            `translate(36, 22) rotate(${(hipFollowR + deployRatio * 14).toFixed(2)})`,
          );
        }
        HIP_FEATHERS.forEach((idx) => {
          const leftH = leftHipFeatherRefs.current[idx];
          const rightH = rightHipFeatherRefs.current[idx];
          const fan = 14 + idx * 13 + deployRatio * 12;
          const flutter = Math.sin(time * 2.2 + idx * 0.6) * 1.4;
          if (leftH) {
            leftH.setAttribute('transform', `rotate(${(fan + flutter).toFixed(2)})`);
          }
          if (rightH) {
            rightH.setAttribute('transform', `rotate(${(-fan - flutter).toFixed(2)})`);
          }
        });

        // Dorsal Shoulder-Cowl Air-Intake Vanes
        const collarFlare = deployRatio * 7 + Math.sin(time * 1.8) * 1.1;
        if (leftCollarFeatherRef.current) {
          leftCollarFeatherRef.current.setAttribute(
            'transform',
            `translate(-22, -98) rotate(${(-collarFlare).toFixed(2)})`,
          );
        }
        if (rightCollarFeatherRef.current) {
          rightCollarFeatherRef.current.setAttribute(
            'transform',
            `translate(22, -98) rotate(${collarFlare.toFixed(2)})`,
          );
        }

        // Torso & Leg Conduit Energy Flow
        const conduitOffset = (-time * 28).toFixed(1);
        conduitLeftRef.current?.setAttribute('stroke-dashoffset', conduitOffset);
        conduitRightRef.current?.setAttribute('stroke-dashoffset', conduitOffset);
        legConduitLeftRef.current?.setAttribute('stroke-dashoffset', conduitOffset);
        legConduitRightRef.current?.setAttribute('stroke-dashoffset', conduitOffset);

        if (reactorTurbineRef.current) {
          reactorTurbineRef.current.setAttribute(
            'transform',
            `rotate(${turbineAngle.toFixed(2)})`,
          );
        }
        if (reactorRingRef.current) {
          reactorRingRef.current.setAttribute(
            'transform',
            `rotate(${(-turbineAngle * 0.65).toFixed(2)})`,
          );
        }
        if (reactorCoreRef.current) {
          const corePulse = 0.82 + Math.sin(time * 2.2) * 0.14 + totalActivity * 0.12;
          reactorCoreRef.current.setAttribute('opacity', Math.min(1, corePulse).toFixed(2));
        }

        if (headGroupRef.current) {
          headGroupRef.current.setAttribute(
            'transform',
            `translate(${currentHeadShift.current.x.toFixed(2)}, ${(-148 + currentHeadShift.current.y).toFixed(2)}) rotate(${currentHeadTilt.current.toFixed(2)})`,
          );
        }

        if (pupilsGroupRef.current) {
          pupilsGroupRef.current.setAttribute(
            'transform',
            `translate(${currentPupil.current.x.toFixed(2)}, ${currentPupil.current.y.toFixed(2)})`,
          );
        }

        const blinkCycle = time % 9.2;
        const blinkScaleY =
          blinkCycle > 8.85
            ? Math.max(0.08, Math.abs(Math.cos(((blinkCycle - 8.85) / 0.35) * Math.PI)))
            : 1 + clickPulse.current * 0.14;
        leftEyeGroupRef.current?.setAttribute(
          'transform',
          `translate(-14, -3) scale(1, ${blinkScaleY.toFixed(2)})`,
        );
        rightEyeGroupRef.current?.setAttribute(
          'transform',
          `translate(14, -3) scale(1, ${blinkScaleY.toFixed(2)})`,
        );

        if (visorScanRef.current) {
          const scanX = Math.sin(time * 1.55) * 20;
          visorScanRef.current.setAttribute('x1', (scanX - 7).toFixed(1));
          visorScanRef.current.setAttribute('x2', (scanX + 7).toFixed(1));
        }

        // Articulated Left Arm (Balanced Flight Stance / Guard Stance)
        if (shoulderArmRef.current) {
          const shoulderLocalDeg = currentShoulderWorldDeg.current - totalBodyDeg;
          shoulderArmRef.current.setAttribute(
            'transform',
            `translate(-56, -76) rotate(${shoulderLocalDeg.toFixed(2)})`,
          );
        }

        if (forearmGroupRef.current) {
          forearmGroupRef.current.setAttribute(
            'transform',
            `translate(54, 0) rotate(${forearmCorrection.toFixed(2)})`,
          );
        }

        if (wristGyroRef.current) {
          wristGyroRef.current.setAttribute(
            'transform',
            `translate(62, 0) rotate(${(turbineAngle * 1.4).toFixed(1)})`,
          );
        }

        if (offArmRef.current) {
          const offSwing = isFollowing
            ? -14 + Math.max(-12, Math.min(14, flyVel.current.x * 0.9)) - leanDeg * 0.35
            : Math.sin(time * 0.9) * 1.4 - leanDeg * 0.25;
          offArmRef.current.setAttribute(
            'transform',
            `translate(56, -76) rotate(${offSwing.toFixed(2)})`,
          );
        }
        if (offForearmRef.current) {
          const offElbow = isFollowing ? -12 + Math.cos(time * 1.5) * 3.5 : -6 + Math.cos(time * 1.0) * 1.5;
          offForearmRef.current.setAttribute(
            'transform',
            `translate(17, 48) rotate(${offElbow.toFixed(2)})`,
          );
        }

        // Click shockwaves inside SVG
        if (clickPulse.current > 0.02) {
          clickPulse.current *= 0.9;
          if (pulseRingRef.current) {
            const r = 10 + (1 - clickPulse.current) * 38;
            pulseRingRef.current.setAttribute('r', r.toFixed(1));
            pulseRingRef.current.setAttribute('opacity', (clickPulse.current * 0.9).toFixed(2));
          }
          if (chestPulseRingRef.current) {
            const cr = 18 + (1 - clickPulse.current) * 52;
            chestPulseRingRef.current.setAttribute('r', cr.toFixed(1));
            chestPulseRingRef.current.setAttribute('opacity', (clickPulse.current * 0.72).toFixed(2));
          }
          if (flightPulseRef.current) {
            const fr = 48 + (1 - clickPulse.current) * 85;
            flightPulseRef.current.setAttribute('r', fr.toFixed(1));
            flightPulseRef.current.setAttribute('opacity', (clickPulse.current * 0.55).toFixed(2));
          }
        } else {
          clickPulse.current = 0;
          pulseRingRef.current?.setAttribute('opacity', '0');
          chestPulseRingRef.current?.setAttribute('opacity', '0');
          flightPulseRef.current?.setAttribute('opacity', '0');
        }

        // Full-Viewport Canvas: Flight Wake Ribbon, Jet-Boot Contrail Particles, & Photonic Guide Beam
        if (ctx && canvas) {
          ctx.clearRect(0, 0, vw, vh);
          const activeTheme = themeRef.current;

          // Update flight core ribbon trail
          const coreSvg = upperToSvg(0, -54);
          const coreScreenX = svgToScreenX(coreSvg.x);
          const coreScreenY = svgToScreenY(coreSvg.y);

          if (flySpeed > 0.6) {
            ribbonRef.current.push({ x: coreScreenX, y: coreScreenY });
            if (ribbonRef.current.length > 18) ribbonRef.current.shift();

            // Emit jet-boot thruster exhaust wake sparks
            const leftBootSvg = flightToSvg(-46, 260);
            const rightBootSvg = flightToSvg(42, 263);
            if (wakeRef.current.length < 36) {
              wakeRef.current.push(
                {
                  x: svgToScreenX(leftBootSvg.x),
                  y: svgToScreenY(leftBootSvg.y),
                  vx: -flyVel.current.x * 0.18 + (Math.random() - 0.5) * 0.9,
                  vy: -flyVel.current.y * 0.18 + 0.9 + Math.random() * 0.8,
                  life: 1,
                  decay: 0.032 + Math.random() * 0.02,
                  size: 1.6 + Math.random() * 1.4,
                  isAccent: Math.random() > 0.35,
                },
                {
                  x: svgToScreenX(rightBootSvg.x),
                  y: svgToScreenY(rightBootSvg.y),
                  vx: -flyVel.current.x * 0.18 + (Math.random() - 0.5) * 0.9,
                  vy: -flyVel.current.y * 0.18 + 0.9 + Math.random() * 0.8,
                  life: 1,
                  decay: 0.032 + Math.random() * 0.02,
                  size: 1.6 + Math.random() * 1.4,
                  isAccent: Math.random() > 0.35,
                },
              );
            }
          } else if (ribbonRef.current.length > 0) {
            ribbonRef.current.shift();
          }

          // Render aerodynamic flight contrail ribbon
          if (ribbonRef.current.length > 2) {
            for (let i = 1; i < ribbonRef.current.length; i++) {
              const p0 = ribbonRef.current[i - 1];
              const p1 = ribbonRef.current[i];
              const alpha = (i / ribbonRef.current.length) * 0.22;
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle = `rgba(${activeTheme.secondaryRgb}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = (i / ribbonRef.current.length) * 2.4;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Render jet-boot thruster particles
          const nextWake: FlightWakeParticle[] = [];
          for (const p of wakeRef.current) {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;
            if (p.life > 0.05) {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
              const rgb = p.isAccent ? activeTheme.accentRgb : activeTheme.secondaryRgb;
              ctx.fillStyle = `rgba(${rgb}, ${(p.life * 0.52).toFixed(2)})`;
              ctx.fill();
              nextWake.push(p);
            }
          }
          wakeRef.current = nextWake;

          // Eye-Tracking Arrow Line & Reticle (active only when fly movement is OFF)
          if (beamEnabledRef.current && !isFollowing && pointerActive) {
            const px = pointerPos.current.x;
            const py = pointerPos.current.y;

            const headTiltRad = (currentHeadTilt.current * Math.PI) / 180;
            const cosH = Math.cos(headTiltRad);
            const sinH = Math.sin(headTiltRad);
            const headToSvg = (hx: number, hy: number) => {
              const lx = currentHeadShift.current.x + hx * cosH - hy * sinH;
              const ly = -148 + currentHeadShift.current.y + hx * sinH + hy * cosH;
              return upperToSvg(lx, ly);
            };

            const leftEyeSvg = headToSvg(-14 + currentPupil.current.x, -3 + currentPupil.current.y);
            const rightEyeSvg = headToSvg(14 + currentPupil.current.x, -3 + currentPupil.current.y);
            const leftEyeScreenX = svgToScreenX(leftEyeSvg.x);
            const leftEyeScreenY = svgToScreenY(leftEyeSvg.y);
            const rightEyeScreenX = svgToScreenX(rightEyeSvg.x);
            const rightEyeScreenY = svgToScreenY(rightEyeSvg.y);
            const eyeMidScreenX = (leftEyeScreenX + rightEyeScreenX) * 0.5;
            const eyeMidScreenY = (leftEyeScreenY + rightEyeScreenY) * 0.5;

            const eyeDx = px - eyeMidScreenX;
            const eyeDy = py - eyeMidScreenY;
            const eyeDist = Math.hypot(eyeDx, eyeDy);

            if (eyeDist > 34) {
              const ux = eyeDx / eyeDist;
              const uy = eyeDy / eyeDist;
              const angle = Math.atan2(uy, ux);

              const convergeDist = Math.min(34, eyeDist * 0.24);
              const fx = eyeMidScreenX + ux * convergeDist;
              const fy = eyeMidScreenY + uy * convergeDist;

              // Stop arrowhead slightly short of pointer tip for unobstructed clicking
              const tipX = px - ux * 11;
              const tipY = py - uy * 11;

              // Twin precision optical lines from each eye converging into the arrow shaft
              ctx.save();
              ctx.lineWidth = 1.15;
              ctx.lineCap = 'round';
              ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, 0.62)`;
              ctx.beginPath();
              ctx.moveTo(leftEyeScreenX, leftEyeScreenY);
              ctx.lineTo(fx, fy);
              ctx.moveTo(rightEyeScreenX, rightEyeScreenY);
              ctx.lineTo(fx, fy);
              ctx.stroke();

              // Luminous iris & focal convergence points
              ctx.fillStyle = `rgba(${activeTheme.accentRgb}, 0.85)`;
              ctx.beginPath();
              ctx.arc(leftEyeScreenX, leftEyeScreenY, 1.7, 0, Math.PI * 2);
              ctx.arc(rightEyeScreenX, rightEyeScreenY, 1.7, 0, Math.PI * 2);
              ctx.arc(fx, fy, 1.6, 0, Math.PI * 2);
              ctx.fill();

              // Main dashed optical arrow shaft
              const grad = ctx.createLinearGradient(fx, fy, tipX, tipY);
              grad.addColorStop(0, `rgba(${activeTheme.accentRgb}, 0.72)`);
              grad.addColorStop(0.5, `rgba(${activeTheme.secondaryRgb}, 0.42)`);
              grad.addColorStop(1, `rgba(${activeTheme.accentRgb}, 0.78)`);

              ctx.beginPath();
              ctx.moveTo(fx, fy);
              ctx.lineTo(tipX, tipY);
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.55;
              ctx.setLineDash([8, 5]);
              ctx.lineDashOffset = -time * 28;
              ctx.stroke();

              // Solid inner core segment near the eyes for executive depth
              const coreRatio = Math.min(0.38, 125 / eyeDist);
              const cx2 = fx + (tipX - fx) * coreRatio;
              const cy2 = fy + (tipY - fy) * coreRatio;
              const coreGrad = ctx.createLinearGradient(fx, fy, cx2, cy2);
              coreGrad.addColorStop(0, `rgba(${activeTheme.accentRgb}, 0.86)`);
              coreGrad.addColorStop(1, `rgba(${activeTheme.accentRgb}, 0)`);
              ctx.setLineDash([]);
              ctx.beginPath();
              ctx.moveTo(fx, fy);
              ctx.lineTo(cx2, cy2);
              ctx.strokeStyle = coreGrad;
              ctx.lineWidth = 2;
              ctx.stroke();

              // Sleek directional chevron spearhead pointing at cursor
              ctx.save();
              ctx.translate(tipX, tipY);
              ctx.rotate(angle);
              ctx.beginPath();
              ctx.moveTo(2, 0);
              ctx.lineTo(-10, -4.6);
              ctx.lineTo(-7, 0);
              ctx.lineTo(-10, 4.6);
              ctx.closePath();
              ctx.fillStyle = `rgba(${activeTheme.accentRgb}, 0.92)`;
              ctx.fill();
              ctx.strokeStyle = activeTheme.accentSoft;
              ctx.lineWidth = 0.8;
              ctx.stroke();
              ctx.restore();

              // Subtle orbital target arc around cursor tip
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(-time * 0.7);
              ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, 0.34)`;
              ctx.lineWidth = 1;
              for (let k = 0; k < 3; k++) {
                const start = (k * Math.PI * 2) / 3;
                ctx.beginPath();
                ctx.arc(0, 0, 14, start, start + 0.55);
                ctx.stroke();
              }
              ctx.restore();
              ctx.restore();

              // Travelling photonic pulse sparks along the arrow line
              if (sparksRef.current.length < 10 && Math.random() < 0.24 + energyBoost * 0.28) {
                sparksRef.current.push({
                  progress: 0,
                  speed: 0.022 + Math.random() * 0.014,
                  size: 1.2 + Math.random() * 1.1,
                });
              }

              const nextSparks: BeamSpark[] = [];
              for (const spark of sparksRef.current) {
                spark.progress += spark.speed;
                if (spark.progress < 0.94) {
                  const sx = fx + (tipX - fx) * spark.progress;
                  const sy = fy + (tipY - fy) * spark.progress;
                  const alpha = (1 - spark.progress) * 0.76;
                  ctx.beginPath();
                  ctx.arc(sx, sy, spark.size, 0, Math.PI * 2);
                  ctx.fillStyle = `rgba(${activeTheme.accentRgb}, ${alpha.toFixed(2)})`;
                  ctx.fill();
                  nextSparks.push(spark);
                }
              }
              sparksRef.current = nextSparks;
            }

            if (clickPulse.current > 0.04) {
              const r = 9 + (1 - clickPulse.current) * 30;
              ctx.beginPath();
              ctx.arc(clickOrigin.current.x, clickOrigin.current.y, r, 0, Math.PI * 2);
              ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, ${(clickPulse.current * 0.58).toFixed(2)})`;
              ctx.lineWidth = 1.4;
              ctx.stroke();
            }
          } else {
            sparksRef.current = [];
          }
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [robotVisible, finePointer, shouldReduceMotion]);

  if (!robotVisible) {
    return null;
  }

  const showWings = robotStyle === 'apex-wing';
  const showOrbital = robotStyle === 'aegis-orbital';
  const isStealth = robotStyle === 'stealth-core';

  return (
    <>
      {/* Full-Viewport Flight Wake Contrails, Photonic Beam & Target Reticle Canvas */}
      {finePointer && !shouldReduceMotion && (
        <canvas
          ref={beamCanvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[2]"
        />
      )}

      {/* Flying Full-Body Executive Sentinel Tracking Cursor Across Viewport */}
      <div
        ref={containerRef}
        aria-hidden="true"
        style={{ transform: 'translate3d(calc(100vw - 305px), calc(100vh - 365px), 0)' }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block select-none opacity-95 will-change-transform"
      >
        <svg
          viewBox="-260 -280 520 580"
          className="aspect-[520/580] w-[215px] md:w-[235px] lg:w-[260px] xl:w-[285px] overflow-visible drop-shadow-[0_26px_48px_rgba(0,0,0,0.78)]"
        >
          <defs>
            <linearGradient id="hiArmor" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor={theme.secondary} stopOpacity="0.48" />
              <stop offset="28%" stopColor={theme.bgMain} />
              <stop offset="68%" stopColor={theme.bgDeep} />
              <stop offset="100%" stopColor="#04070D" />
            </linearGradient>

            <linearGradient id="hiCarbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#131924" />
              <stop offset="100%" stopColor="#030508" />
            </linearGradient>

            <linearGradient id="hiBevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.accentLight} stopOpacity="0.48" />
              <stop offset="45%" stopColor={theme.secondary} stopOpacity="0.22" />
              <stop offset="100%" stopColor={theme.bgDeep} stopOpacity="0.96" />
            </linearGradient>

            <linearGradient id="hiStarkGold" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor={theme.accentSoft} stopOpacity="0.92" />
              <stop offset="32%" stopColor={theme.accentLight} stopOpacity="0.86" />
              <stop offset="68%" stopColor={theme.accent} stopOpacity="0.84" />
              <stop offset="100%" stopColor={theme.bgDeep} stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="hiSpecular" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="45%" stopColor={theme.accentSoft} stopOpacity="0.14" />
              <stop offset="100%" stopColor={theme.bgDeep} stopOpacity="0" />
            </linearGradient>

            <linearGradient id="hiFeatherPrimary" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.accentLight} stopOpacity="0.78" />
              <stop offset="52%" stopColor={theme.secondary} stopOpacity="0.38" />
              <stop offset="100%" stopColor={theme.bgDeep} stopOpacity="0.94" />
            </linearGradient>

            <linearGradient id="hiFeatherCovert" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.accent} stopOpacity="0.72" />
              <stop offset="100%" stopColor={theme.bgMain} stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="hiFeatherPlume" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={theme.bgDeep} stopOpacity="0.9" />
              <stop offset="55%" stopColor={theme.accent} stopOpacity="0.58" />
              <stop offset="100%" stopColor={theme.accentSoft} stopOpacity="0.88" />
            </linearGradient>

            <radialGradient id="hiAura" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor={theme.accent} stopOpacity="0.26" />
              <stop offset="55%" stopColor={theme.secondary} stopOpacity="0.1" />
              <stop offset="100%" stopColor={theme.bgMain} stopOpacity="0" />
            </radialGradient>

            <radialGradient id="hiReactorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={theme.accentSoft} stopOpacity="0.98" />
              <stop offset="46%" stopColor={theme.accentLight} stopOpacity="0.62" />
              <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
            </radialGradient>

            <linearGradient id="hiVisorGlass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#03050A" />
              <stop offset="65%" stopColor={theme.bgDeep} />
              <stop offset="100%" stopColor={theme.secondary} stopOpacity="0.24" />
            </linearGradient>

            <linearGradient id="hiBootThruster" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.accentSoft} stopOpacity="0.95" />
              <stop offset="45%" stopColor={theme.accentLight} stopOpacity="0.52" />
              <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle Atmospheric Flight Aura */}
          <ellipse cx="0" cy="-16" rx="220" ry="255" fill="url(#hiAura)" />

          {/* Back Telemetry Gyroscope Halos */}
          {!isStealth && (
            <g transform="translate(0, -64)">
              <g ref={outerRingRef}>
                <circle
                  cx="0"
                  cy="0"
                  r={showOrbital ? '184' : '158'}
                  fill="none"
                  stroke={theme.secondary}
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
                {OUTER_TICKS.map((tick) => {
                  const angle = (tick * 6 * Math.PI) / 180;
                  const isMajor = tick % 5 === 0;
                  const outerR = showOrbital ? 184 : 158;
                  const innerR = outerR - (isMajor ? 10 : 5);
                  return (
                    <line
                      key={tick}
                      x1={innerR * Math.cos(angle)}
                      y1={innerR * Math.sin(angle)}
                      x2={outerR * Math.cos(angle)}
                      y2={outerR * Math.sin(angle)}
                      stroke={isMajor ? theme.accentLight : theme.secondary}
                      strokeOpacity={isMajor ? 0.62 : 0.24}
                      strokeWidth={isMajor ? 1.5 : 0.85}
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>

              <g ref={innerRingRef}>
                <circle
                  cx="0"
                  cy="0"
                  r={showOrbital ? '150' : '128'}
                  fill="none"
                  stroke={theme.accent}
                  strokeOpacity={showOrbital ? '0.48' : '0.32'}
                  strokeWidth={showOrbital ? '2' : '1.4'}
                  strokeDasharray="88 32 46 28 118 38"
                  strokeLinecap="round"
                />
                {showOrbital && (
                  <circle
                    cx="0"
                    cy="0"
                    r="134"
                    fill="none"
                    stroke={theme.secondary}
                    strokeOpacity="0.38"
                    strokeWidth="1.1"
                    strokeDasharray="16 20"
                  />
                )}
              </g>

              {showOrbital && (
                <g ref={droneOrbitRef} transform="rotate(0)">
                  <g transform="translate(-168, 0)">
                    <polygon
                      points="0,-9 9,0 0,9 -9,0"
                      fill={theme.bgDeep}
                      stroke={theme.accentLight}
                      strokeWidth="1.5"
                    />
                    <circle cx="0" cy="0" r="2.8" fill={theme.accentSoft} />
                  </g>
                  <g transform="translate(168, 0)">
                    <polygon
                      points="0,-9 9,0 0,9 -9,0"
                      fill={theme.bgDeep}
                      stroke={theme.accentLight}
                      strokeWidth="1.5"
                    />
                    <circle cx="0" cy="0" r="2.8" fill={theme.accentSoft} />
                  </g>
                </g>
              )}
            </g>
          )}

          {/* Subtle Anti-Gravity Flight Pulse Halo */}
          <ellipse
            ref={flightHaloRef}
            cx="0"
            cy="274"
            rx="78"
            ry="14"
            fill="none"
            stroke={theme.accentLight}
            strokeWidth="1.4"
            strokeDasharray="24 14"
            opacity="0.36"
          />
          <circle
            ref={flightPulseRef}
            cx="0"
            cy="-20"
            r="48"
            fill="none"
            stroke={theme.accentSoft}
            strokeWidth="1.8"
            opacity="0"
          />

          {/* BANKING FLIGHT CHASSIS (Rotates smoothly into turns around 0,0) */}
          <g ref={flightBodyRef} transform="rotate(0)">
            {/* LOWER BODY: DYNAMIC AIRBORNE LEGS + JET-BOOT THRUSTERS + HIP FEATHERS */}
            <g>
              {/* Hip Mechanical Air-Brake Stabilizer Flaps */}
              {!isStealth && (
                <>
                  <g ref={leftHipWingRef} transform="translate(-36, 22)">
                    {HIP_FEATHERS.map((idx) => {
                      const reach = 42 - idx * 8;
                      return (
                        <g
                          key={`lh-${idx}`}
                          ref={(el) => {
                            leftHipFeatherRefs.current[idx] = el;
                          }}
                          transform={`rotate(${14 + idx * 13})`}
                        >
                          <path
                            d={`M0 -2 L${-reach} 8 L${-reach + 6} 18 L-4 8 Z`}
                            fill="url(#hiArmor)"
                            stroke={theme.accentLight}
                            strokeOpacity={0.78 - idx * 0.14}
                            strokeWidth="1.15"
                            strokeLinejoin="round"
                          />
                        </g>
                      );
                    })}
                  </g>

                  <g ref={rightHipWingRef} transform="translate(36, 22)">
                    {HIP_FEATHERS.map((idx) => {
                      const reach = 42 - idx * 8;
                      return (
                        <g
                          key={`rh-${idx}`}
                          ref={(el) => {
                            rightHipFeatherRefs.current[idx] = el;
                          }}
                          transform={`rotate(${-14 - idx * 13})`}
                        >
                          <path
                            d={`M0 -2 L${reach} 8 L${reach - 6} 18 L4 8 Z`}
                            fill="url(#hiArmor)"
                            stroke={theme.accentLight}
                            strokeOpacity={0.78 - idx * 0.14}
                            strokeWidth="1.15"
                            strokeLinejoin="round"
                          />
                        </g>
                      );
                    })}
                  </g>
                </>
              )}

              {/* Carbon Sub-Pelvis Exo-Frame */}
              <path
                d="M-29 24 H29 L21 50 H-21 Z"
                fill="url(#hiCarbon)"
                stroke={theme.secondary}
                strokeOpacity="0.52"
                strokeWidth="1.2"
              />

              {/* LEFT STARK ARMORED LEG + KNEE COWL + JET-BOOT THRUSTER */}
              <g ref={leftLegRef}>
                <circle cx="-24" cy="40" r="10.5" fill="url(#hiCarbon)" stroke={theme.accent} strokeWidth="1.5" />
                <line x1="-18" y1="46" x2="-28" y2="128" stroke={theme.secondary} strokeOpacity="0.65" strokeWidth="3.2" strokeLinecap="round" />

                {/* Sculpted Thigh Armor */}
                <path
                  d="M-38 35 L-11 38 L-15 120 L-33 128 L-48 114 L-47 58 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accent}
                  strokeOpacity="0.9"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                {/* Gold/Accent Quadriceps Trim Plate */}
                <path
                  d="M-43 56 L-21 48 L-22 108 L-41 104 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.58"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M-40 60 L-24 54 L-25 82 L-39 78 Z"
                  fill="url(#hiSpecular)"
                />

                <path
                  ref={legConduitLeftRef}
                  d="M-36 56 L-39 116 M-42 152 L-45 216"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeOpacity="0.82"
                  strokeWidth="1.4"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />

                {/* Hydraulic Knee Joint + Angular Mk.85 Knee Cowl */}
                <circle cx="-35" cy="134" r="11.5" fill="url(#hiCarbon)" stroke={theme.accentLight} strokeWidth="1.6" />
                <circle cx="-35" cy="134" r="4.5" fill={theme.accent} fillOpacity="0.9" />
                <path
                  d="M-47 126 L-35 112 L-23 126 L-26 144 L-35 151 L-44 144 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <polygon
                  points="-35,118 -29,130 -35,144 -41,130"
                  fill="url(#hiArmor)"
                  stroke={theme.accentSoft}
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />

                {/* Sleek Calf Air-Brake Flap */}
                <path
                  d="M-50 150 L-61 164 L-57 192 L-49 182 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accentLight}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />

                {/* Sculpted Lower Greave & Shin Crest */}
                <path
                  d="M-50 144 L-23 146 L-27 224 L-41 233 L-54 222 L-55 168 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accent}
                  strokeOpacity="0.9"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M-46 154 L-31 154 L-33 216 L-45 214 Z"
                  fill="url(#hiBevel)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <circle cx="-41" cy="232" r="8" fill="url(#hiCarbon)" stroke={theme.accentLight} strokeWidth="1.5" />

                {/* Angular Mk.85 Repulsor Flight Boot */}
                <path
                  d="M-52 232 L-30 232 L-25 250 L-36 258 L-66 256 L-65 245 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M-59 246 L-33 246" stroke={theme.accentSoft} strokeOpacity="0.65" strokeWidth="1.1" />
                {/* Jet-Boot Thruster Flame */}
                <path
                  ref={leftBootPlumeRef}
                  d="M-12 0 L-5 32 L0 42 L5 32 L12 0 Z"
                  transform="translate(-46, 258)"
                  fill="url(#hiBootThruster)"
                />
              </g>

              {/* RIGHT STARK ARMORED LEG + KNEE COWL + JET-BOOT THRUSTER */}
              <g ref={rightLegRef}>
                <circle cx="24" cy="40" r="10.5" fill="url(#hiCarbon)" stroke={theme.accent} strokeWidth="1.5" />
                <line x1="17" y1="46" x2="26" y2="130" stroke={theme.secondary} strokeOpacity="0.65" strokeWidth="3.2" strokeLinecap="round" />

                <path
                  d="M11 38 L38 35 L46 58 L47 116 L31 128 L15 120 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accent}
                  strokeOpacity="0.9"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 48 L43 56 L40 105 L21 108 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.58"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 54 L40 60 L38 78 L24 82 Z"
                  fill="url(#hiSpecular)"
                />

                <path
                  ref={legConduitRightRef}
                  d="M35 56 L37 116 M40 154 L43 218"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeOpacity="0.82"
                  strokeWidth="1.4"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />

                <circle cx="33" cy="136" r="11.5" fill="url(#hiCarbon)" stroke={theme.accentLight} strokeWidth="1.6" />
                <circle cx="33" cy="136" r="4.5" fill={theme.accent} fillOpacity="0.9" />
                <path
                  d="M21 128 L33 114 L45 128 L42 146 L33 153 L24 146 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <polygon
                  points="33,120 39,132 33,146 27,132"
                  fill="url(#hiArmor)"
                  stroke={theme.accentSoft}
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />

                {/* Sleek Calf Air-Brake Flap */}
                <path
                  d="M48 152 L59 166 L55 194 L47 184 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accentLight}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />

                <path
                  d="M22 146 L48 144 L53 170 L51 226 L38 236 L26 226 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accent}
                  strokeOpacity="0.9"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M30 154 L45 154 L44 216 L32 216 Z"
                  fill="url(#hiBevel)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <circle cx="38" cy="236" r="8" fill="url(#hiCarbon)" stroke={theme.accentLight} strokeWidth="1.5" />

                <path
                  d="M27 236 L49 236 L62 247 L62 258 L32 260 L23 252 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M31 248 L56 248" stroke={theme.accentSoft} strokeOpacity="0.65" strokeWidth="1.1" />
                <path
                  ref={rightBootPlumeRef}
                  d="M-12 0 L-5 32 L0 42 L5 32 L12 0 Z"
                  transform="translate(42, 261)"
                  fill="url(#hiBootThruster)"
                />
              </g>

              {/* Sculpted Mk.85 Pelvic Belt & V-Cut Armor */}
              <path
                d="M-36 12 L-16 17 H16 L36 12 L42 32 L17 50 H-17 L-42 32 Z"
                fill="url(#hiArmor)"
                stroke={theme.accent}
                strokeOpacity="0.92"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M-32 16 L-15 21 H15 L32 16 L24 29 L0 48 L-24 29 Z"
                fill="url(#hiStarkGold)"
                stroke={theme.accentLight}
                strokeOpacity="0.72"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <polygon
                points="0,22 10,32 0,46 -10,32"
                fill="url(#hiArmor)"
                stroke={theme.accentSoft}
                strokeOpacity="0.6"
                strokeWidth="1"
              />
            </g>

            {/* Segmented Stark Abdominal Armor & Lateral Carbon Ribs */}
            <path
              d="M-27 -11 H27 L22 22 H-22 Z"
              fill="url(#hiCarbon)"
              stroke={theme.secondary}
              strokeOpacity="0.58"
              strokeWidth="1.3"
            />
            <path
              d="M-19 -8 H19 L15 0 H-15 Z"
              fill="url(#hiStarkGold)"
              stroke={theme.accentLight}
              strokeOpacity="0.68"
              strokeWidth="1.1"
            />
            <path
              d="M-17 2 H17 L13 10 H-13 Z"
              fill="url(#hiStarkGold)"
              stroke={theme.accentLight}
              strokeOpacity="0.65"
              strokeWidth="1.1"
            />
            <path
              d="M-14 12 H14 L10 19 H-10 Z"
              fill="url(#hiArmor)"
              stroke={theme.accent}
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />
            <line x1="-32" y1="-9" x2="-27" y2="23" stroke={theme.secondary} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="32" y1="-9" x2="27" y2="23" stroke={theme.secondary} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-25" y1="-2" x2="-19" y2="-2" stroke={theme.accent} strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="25" y1="-2" x2="19" y2="-2" stroke={theme.accent} strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="-24" y1="8" x2="-17" y2="8" stroke={theme.accent} strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="24" y1="8" x2="17" y2="8" stroke={theme.accent} strokeOpacity="0.6" strokeWidth="1.4" />

            {/* UPPER BODY: BREATHING + DYNAMIC TORSO LEAN AROUND WAIST PIVOT (0, 12) */}
            <g ref={upperBodyRef} transform="translate(0, 12)">
              <g ref={upperLeanRef} transform="rotate(0)">
                {/* STARK MK.85 BACK NANO-WING THRUSTER BLADES (DEPLOY IN FLIGHT, TUCK AT REST) */}
                {(showWings || showOrbital) && (
                  <>
                    <g ref={leftWingGroupRef} transform="translate(-40, -74)">
                      {showWings &&
                        PRIMARY_FEATHERS.map((idx) => {
                          const reach = 122 - idx * 11;
                          return (
                            <g
                              key={`lp-${idx}`}
                              ref={(el) => {
                                leftPrimaryFeatherRefs.current[idx] = el;
                              }}
                              transform={`rotate(${24 - idx * 10.5})`}
                            >
                              <path
                                d={`M0 -5 L${-reach * 0.72} -9 L${-reach} -2 L${-reach * 0.85} 7 L-10 6 Z`}
                                fill="url(#hiFeatherPrimary)"
                                stroke={theme.accentLight}
                                strokeOpacity={0.85 - idx * 0.08}
                                strokeWidth="1.25"
                                strokeLinejoin="round"
                              />
                              <line
                                x1="-12"
                                y1="-2"
                                x2={-reach + 10}
                                y2="-2"
                                stroke={theme.accentSoft}
                                strokeOpacity={0.72 - idx * 0.08}
                                strokeWidth="1.05"
                                strokeLinecap="round"
                              />
                            </g>
                          );
                        })}

                      {COVERT_FEATHERS.map((idx) => {
                        const reach = showWings ? 76 - idx * 8 : 60 - idx * 7;
                        return (
                          <g
                            key={`lc-${idx}`}
                            ref={(el) => {
                              leftCovertFeatherRefs.current[idx] = el;
                            }}
                            transform={`rotate(${14 - idx * 11})`}
                          >
                            <path
                              d={`M0 -3 L${-reach} -5 L${-reach + 10} 6 L-8 6 Z`}
                              fill="url(#hiStarkGold)"
                              stroke={theme.accentLight}
                              strokeOpacity={0.78 - idx * 0.1}
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />
                          </g>
                        );
                      })}
                    </g>

                    <g ref={rightWingGroupRef} transform="translate(40, -74)">
                      {showWings &&
                        PRIMARY_FEATHERS.map((idx) => {
                          const reach = 122 - idx * 11;
                          return (
                            <g
                              key={`rp-${idx}`}
                              ref={(el) => {
                                rightPrimaryFeatherRefs.current[idx] = el;
                              }}
                              transform={`rotate(${-24 + idx * 10.5})`}
                            >
                              <path
                                d={`M0 -5 L${reach * 0.72} -9 L${reach} -2 L${reach * 0.85} 7 L10 6 Z`}
                                fill="url(#hiFeatherPrimary)"
                                stroke={theme.accentLight}
                                strokeOpacity={0.85 - idx * 0.08}
                                strokeWidth="1.25"
                                strokeLinejoin="round"
                              />
                              <line
                                x1="12"
                                y1="-2"
                                x2={reach - 10}
                                y2="-2"
                                stroke={theme.accentSoft}
                                strokeOpacity={0.72 - idx * 0.08}
                                strokeWidth="1.05"
                                strokeLinecap="round"
                              />
                            </g>
                          );
                        })}

                      {COVERT_FEATHERS.map((idx) => {
                        const reach = showWings ? 76 - idx * 8 : 60 - idx * 7;
                        return (
                          <g
                            key={`rc-${idx}`}
                            ref={(el) => {
                              rightCovertFeatherRefs.current[idx] = el;
                            }}
                            transform={`rotate(${-14 + idx * 11})`}
                          >
                            <path
                              d={`M0 -3 L${reach} -5 L${reach - 10} 6 L8 6 Z`}
                              fill="url(#hiStarkGold)"
                              stroke={theme.accentLight}
                              strokeOpacity={0.78 - idx * 0.1}
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />
                          </g>
                        );
                      })}
                    </g>
                  </>
                )}

                {/* Compact Dorsal Shoulder Micro-Airbrake Vanes */}
                {!isStealth && (
                  <>
                    <g transform="translate(-48, -94)">
                      {SCAPULAR_FEATHERS.map((idx) => {
                        const reach = 38 - idx * 7;
                        return (
                          <g
                            key={`ls-${idx}`}
                            ref={(el) => {
                              leftScapularRefs.current[idx] = el;
                            }}
                            transform={`rotate(${10 - idx * 12})`}
                          >
                            <path
                              d={`M0 0 L${-reach} -14 L${-reach + 8} -3 L-4 4 Z`}
                              fill="url(#hiArmor)"
                              stroke={theme.accentLight}
                              strokeOpacity={0.82 - idx * 0.15}
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />
                          </g>
                        );
                      })}
                    </g>

                    <g transform="translate(48, -94)">
                      {SCAPULAR_FEATHERS.map((idx) => {
                        const reach = 38 - idx * 7;
                        return (
                          <g
                            key={`rs-${idx}`}
                            ref={(el) => {
                              rightScapularRefs.current[idx] = el;
                            }}
                            transform={`rotate(${-10 + idx * 12})`}
                          >
                            <path
                              d={`M0 0 L${reach} -14 L${reach - 8} -3 L4 4 Z`}
                              fill="url(#hiArmor)"
                              stroke={theme.accentLight}
                              strokeOpacity={0.82 - idx * 0.15}
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />
                          </g>
                        );
                      })}
                    </g>
                  </>
                )}

                {/* Sculpted Iron Man Mk.85 Upper Torso & Pectoral Chassis */}
                <path
                  d="M-58 -84 L-34 -102 H34 L58 -84 L48 -28 L27 -3 H-27 L-48 -28 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accent}
                  strokeOpacity="0.94"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                {/* Sculpted Left & Right Pectoral Armor Plates */}
                <path
                  d="M-50 -78 L-17 -65 L-17 -34 L-42 -35 Z"
                  fill="url(#hiBevel)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.54"
                  strokeWidth="1.15"
                  strokeLinejoin="round"
                />
                <path
                  d="M50 -78 L17 -65 L17 -34 L42 -35 Z"
                  fill="url(#hiBevel)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.54"
                  strokeWidth="1.15"
                  strokeLinejoin="round"
                />
                {/* Metallic Pectoral Specular Highlights & Rib Plates */}
                <path d="M-47 -75 L-22 -66 L-24 -52 L-45 -56 Z" fill="url(#hiSpecular)" />
                <path d="M47 -75 L22 -66 L24 -52 L45 -56 Z" fill="url(#hiSpecular)" />
                <path
                  d="M-38 -29 L-16 -24 L-18 -10 L-29 -12 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accent}
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />
                <path
                  d="M38 -29 L16 -24 L18 -10 L29 -12 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accent}
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />

                {/* Twin Clavicular Air-Intake Vents */}
                <polygon
                  points="-39,-90 -21,-85 -25,-75 -43,-80"
                  fill="url(#hiCarbon)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.78"
                  strokeWidth="1.15"
                />
                <line x1="-38" y1="-85" x2="-26" y2="-81" stroke={theme.accent} strokeOpacity="0.65" strokeWidth="1" />
                <polygon
                  points="39,-90 21,-85 25,-75 43,-80"
                  fill="url(#hiCarbon)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.78"
                  strokeWidth="1.15"
                />
                <line x1="38" y1="-85" x2="26" y2="-81" stroke={theme.accent} strokeOpacity="0.65" strokeWidth="1" />

                <path
                  ref={conduitLeftRef}
                  d="M-19 -54 L-36 -66 L-50 -75"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeOpacity="0.82"
                  strokeWidth="1.4"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                />
                <path
                  ref={conduitRightRef}
                  d="M19 -54 L36 -66 L50 -75"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeOpacity="0.82"
                  strokeWidth="1.4"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                />

                {/* Layered Iron Man Shoulder Pauldrons */}
                <path
                  d="M-80 -86 C-76 -105, -56 -110, -42 -100 L-41 -68 L-70 -59 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accentLight}
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M-74 -92 C-66 -104, -52 -106, -44 -99 L-46 -84 L-70 -76 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentSoft}
                  strokeOpacity="0.65"
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <path
                  d="M-76 -94 L-54 -116 L-45 -100 Z"
                  fill="url(#hiFeatherCovert)"
                  stroke={theme.accentSoft}
                  strokeOpacity="0.72"
                  strokeWidth="1"
                />

                <path
                  d="M80 -86 C76 -105, 56 -110, 42 -100 L41 -68 L70 -59 Z"
                  fill="url(#hiArmor)"
                  stroke={theme.accentLight}
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M74 -92 C66 -104, 52 -106, 44 -99 L46 -84 L70 -76 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentSoft}
                  strokeOpacity="0.65"
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <path
                  d="M76 -94 L54 -116 L45 -100 Z"
                  fill="url(#hiFeatherCovert)"
                  stroke={theme.accentSoft}
                  strokeOpacity="0.72"
                  strokeWidth="1"
                />

                {/* Iconic Stark Inverted-Triangle / Shield Arc Reactor */}
                <g transform="translate(0, -54)">
                  <circle cx="0" cy="0" r="30" fill="url(#hiReactorGlow)" opacity="0.54" />
                  <polygon
                    points="-23,-14 23,-14 15,5 0,22 -15,5"
                    fill="url(#hiCarbon)"
                    stroke={theme.accentLight}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="-17,-10 17,-10 11,3 0,16 -11,3"
                    fill="none"
                    stroke={theme.accentSoft}
                    strokeOpacity="0.78"
                    strokeWidth="1.2"
                  />
                  <circle
                    ref={reactorRingRef}
                    cx="0"
                    cy="-2"
                    r="11.5"
                    fill="none"
                    stroke={theme.secondary}
                    strokeOpacity="0.82"
                    strokeWidth="1.2"
                    strokeDasharray="5 3"
                  />
                  <g ref={reactorTurbineRef}>
                    {REACTOR_VANES.map((idx) => (
                      <path
                        key={idx}
                        d="M-1.8 -5 L1.8 -5 L3 -11 L-3 -11 Z"
                        transform={`rotate(${idx * 60})`}
                        fill={theme.accentLight}
                        fillOpacity="0.88"
                      />
                    ))}
                  </g>
                  <polygon
                    ref={reactorCoreRef}
                    points="-7,-5 7,-5 0,7"
                    fill={theme.accentSoft}
                    stroke={theme.accentLight}
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle
                    ref={chestPulseRingRef}
                    cx="0"
                    cy="0"
                    r="18"
                    fill="none"
                    stroke={theme.accentSoft}
                    strokeWidth="1.8"
                    opacity="0"
                  />
                </g>

                {/* Dorsal Shoulder-Cowl Air-Intake Vanes Behind Neck */}
                <g ref={leftCollarFeatherRef} transform="translate(-22, -98)">
                  <path
                    d="M0 0 L-16 -22 L-6 -20 L2 2 Z"
                    fill="url(#hiArmor)"
                    stroke={theme.accentLight}
                    strokeOpacity="0.88"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </g>
                <g ref={rightCollarFeatherRef} transform="translate(22, -98)">
                  <path
                    d="M0 0 L16 -22 L6 -20 L-2 2 Z"
                    fill="url(#hiArmor)"
                    stroke={theme.accentLight}
                    strokeOpacity="0.88"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Armored Collar Cowl & Articulated Titanium Neck */}
                <path
                  d="M-32 -102 L-19 -115 H19 L32 -102 L23 -91 H-23 Z"
                  fill="url(#hiStarkGold)"
                  stroke={theme.accentLight}
                  strokeOpacity="0.82"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M-16 -102 L-11 -121 H11 L16 -102 Z"
                  fill="url(#hiCarbon)"
                  stroke={theme.secondary}
                  strokeWidth="1.3"
                />
                <line x1="-12" y1="-111" x2="12" y2="-111" stroke={theme.accent} strokeOpacity="0.7" strokeWidth="1.2" />
                <line x1="-5" y1="-119" x2="-5" y2="-102" stroke={theme.accentLight} strokeWidth="1.4" />
                <line x1="5" y1="-119" x2="5" y2="-102" stroke={theme.accentLight} strokeWidth="1.4" />

                {/* IRON MAN MK.85 CLEAN SCULPTED HELMET, METALLIC FACEPLATE & TRACKING EYES */}
                <g ref={headGroupRef} transform="translate(0, -148)">
                  {/* Stepped Ear Audio-Transducer Pods */}
                  <path
                    d="M-32 -12 L-37 -8 L-37 8 L-31 12 Z"
                    fill="url(#hiCarbon)"
                    stroke={theme.accentLight}
                    strokeWidth="1.4"
                  />
                  <path
                    d="M32 -12 L37 -8 L37 8 L31 12 Z"
                    fill="url(#hiCarbon)"
                    stroke={theme.accentLight}
                    strokeWidth="1.4"
                  />

                  {/* Smooth Domed Outer Armored Helmet Cranium */}
                  <path
                    d="M-27 -27 C-21 -42, -10 -46, 0 -46 C10 -46, 21 -42, 27 -27 L33 -12 L31 10 L19 27 L8 33 H-8 L-19 27 L-31 10 L-33 -12 Z"
                    fill="url(#hiArmor)"
                    stroke={theme.accentLight}
                    strokeOpacity="0.96"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />

                  {/* Signature Luminous Two-Tone Iron Man Faceplate Mask */}
                  <path
                    d="M-20 -35 L-10 -22 H10 L20 -35 L25 -14 L22 8 L13 25 L6 30 H-6 L-13 25 L-22 8 L-25 -14 Z"
                    fill="url(#hiStarkGold)"
                    stroke={theme.accentSoft}
                    strokeOpacity="0.88"
                    strokeWidth="1.35"
                    strokeLinejoin="round"
                  />
                  {/* Metallic Forehead Sheen */}
                  <path d="M-17 -33 L-9 -24 H9 L17 -33 L12 -39 H-12 Z" fill="url(#hiSpecular)" />

                  {/* Cheekbone & Jaw Armor Panel Lines */}
                  <path d="M-24 -12 L-16 8 L-10 22" fill="none" stroke="#05070B" strokeOpacity="0.7" strokeWidth="1.3" />
                  <path d="M24 -12 L16 8 L10 22" fill="none" stroke="#05070B" strokeOpacity="0.7" strokeWidth="1.3" />
                  <path d="M-19 -34 L-8 -22 H8 L19 -34" fill="none" stroke="#05070B" strokeOpacity="0.65" strokeWidth="1.3" />

                  {/* Deep Dark Visor Eye Trench for High-Contrast Glowing Stark Eyes */}
                  <path
                    d="M-25 -12 L-7 -9 L0 -12 L7 -9 L25 -12 L23 5 L8 8 L0 5 L-8 8 L-23 5 Z"
                    fill="#03060C"
                    stroke={theme.accentLight}
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />

                  {/* Iconic Angled Iron Man Eye Sockets + Moving Glowing Irises */}
                  <g ref={pupilsGroupRef}>
                    <g ref={leftEyeGroupRef} transform="translate(-14, -3)">
                      <path
                        d="M-9 -4.5 L8 -2.5 L6.5 4.2 L-7.5 3 Z"
                        fill={theme.accent}
                        fillOpacity="0.45"
                        stroke={theme.accentSoft}
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="3.8"
                        fill={theme.accentLight}
                        fillOpacity="0.92"
                        stroke={theme.accentSoft}
                        strokeWidth="1.1"
                      />
                      <circle cx="0" cy="0" r="1.9" fill="#FFFFFF" />
                      <circle cx="-0.9" cy="-0.9" r="0.8" fill="#FFFFFF" />
                    </g>

                    <g ref={rightEyeGroupRef} transform="translate(14, -3)">
                      <path
                        d="M9 -4.5 L-8 -2.5 L-6.5 4.2 L7.5 3 Z"
                        fill={theme.accent}
                        fillOpacity="0.45"
                        stroke={theme.accentSoft}
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="3.8"
                        fill={theme.accentLight}
                        fillOpacity="0.92"
                        stroke={theme.accentSoft}
                        strokeWidth="1.1"
                      />
                      <circle cx="0" cy="0" r="1.9" fill="#FFFFFF" />
                      <circle cx="-0.9" cy="-0.9" r="0.8" fill="#FFFFFF" />
                    </g>
                  </g>

                  <line
                    ref={visorScanRef}
                    x1="-7"
                    y1="-3"
                    x2="7"
                    y2="-3"
                    stroke={theme.accentSoft}
                    strokeOpacity="0.52"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />

                  {/* Crisp Stark Jawline & Horizontal Mouth Grille */}
                  <path
                    d="M-10 19 H10 L7 25 H-7 Z"
                    fill="url(#hiCarbon)"
                    stroke={theme.accentLight}
                    strokeOpacity="0.72"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                  <line x1="-6" y1="22" x2="6" y2="22" stroke={theme.accentSoft} strokeOpacity="0.65" strokeWidth="1" />
                </g>

                {/* Composed Right Arm + Repulsor Gauntlet */}
                <g ref={offArmRef} transform="translate(56, -76)">
                  <circle cx="0" cy="0" r="9.5" fill="url(#hiCarbon)" stroke={theme.accent} strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="3.4" fill={theme.accentLight} />
                  <path
                    d="M-4 4 L5 48 L22 46 L9 -1 Z"
                    fill="url(#hiArmor)"
                    stroke={theme.accent}
                    strokeOpacity="0.88"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 12 L13 10 L17 40 L7 42 Z"
                    fill="url(#hiStarkGold)"
                    stroke={theme.accentLight}
                    strokeOpacity="0.72"
                    strokeWidth="1"
                  />
                  <g ref={offForearmRef} transform="translate(17, 48) rotate(-8)">
                    <circle cx="0" cy="0" r="7" fill="url(#hiCarbon)" stroke={theme.accentLight} strokeWidth="1.4" />
                    <path
                      d="M-6 4 L-10 50 L-2 56 L7 5 Z"
                      fill="url(#hiArmor)"
                      stroke={theme.accentLight}
                      strokeOpacity="0.92"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M-3 10 L3 10 L1 46 L-5 46 Z"
                      fill="url(#hiStarkGold)"
                      stroke={theme.accentSoft}
                      strokeOpacity="0.65"
                      strokeWidth="0.9"
                    />
                    {/* Glowing Palm Repulsor Node */}
                    <circle cx="-3" cy="52" r="4" fill={theme.accentSoft} stroke={theme.accentLight} strokeWidth="1.1" />
                    <path
                      d="M-7 56 L-9 66 M-3 57 L-3 69 M1 56 L3 67"
                      stroke={theme.accentLight}
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* Articulated Left Arm + Repulsor Gauntlet */}
                <g ref={shoulderArmRef} transform="translate(-56, -76) rotate(114)">
                  <circle cx="0" cy="0" r="10.5" fill="url(#hiCarbon)" stroke={theme.accent} strokeWidth="1.7" />
                  <circle cx="0" cy="0" r="4" fill={theme.accentSoft} />

                  <path
                    d="M6 -7.5 L50 -5.5 L52 5.5 L6 7.5 Z"
                    fill="url(#hiArmor)"
                    stroke={theme.accent}
                    strokeOpacity="0.92"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 -4.5 L44 -3.5 L45 3.5 L14 4.5 Z"
                    fill="url(#hiStarkGold)"
                    stroke={theme.accentLight}
                    strokeOpacity="0.72"
                    strokeWidth="1"
                  />
                  <line x1="15" y1="0" x2="45" y2="0" stroke={theme.accentSoft} strokeOpacity="0.65" strokeWidth="1.1" />

                  <g ref={forearmGroupRef} transform="translate(54, 0)">
                    <circle cx="0" cy="0" r="8" fill="url(#hiCarbon)" stroke={theme.accentLight} strokeWidth="1.5" />
                    <circle cx="0" cy="0" r="3" fill={theme.accentSoft} />

                    {/* Sculpted Mk.85 Repulsor Forearm Gauntlet */}
                    <path
                      d="M5 -7.5 L38 -6 L49 -4 L62 0 L49 5 L38 6 L5 7.5 Z"
                      fill="url(#hiArmor)"
                      stroke={theme.accentLight}
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 -4.5 L40 -3.5 L48 0 L40 3.5 L11 4.5 Z"
                      fill="url(#hiStarkGold)"
                      stroke={theme.accentSoft}
                      strokeOpacity="0.72"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M40 4.5 L51 8.5 L56 5 L46 2 Z"
                      fill="url(#hiCarbon)"
                      stroke={theme.secondary}
                      strokeOpacity="0.88"
                      strokeWidth="1.1"
                      strokeLinejoin="round"
                    />
                    <line x1="12" y1="0" x2="54" y2="0" stroke={theme.accentSoft} strokeOpacity="0.88" strokeWidth="1.3" />

                    {/* Palm Repulsor Emitter & Wrist Gyro */}
                    <circle
                      ref={wristGyroRef}
                      cx="0"
                      cy="0"
                      r="10.5"
                      transform="translate(62, 0)"
                      fill="none"
                      stroke={theme.accentLight}
                      strokeOpacity="0.72"
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                    />
                    <circle cx="62" cy="0" r="4.2" fill={theme.accentSoft} stroke={theme.accentLight} strokeWidth="1.1" />

                    <circle
                      ref={pulseRingRef}
                      cx="62"
                      cy="0"
                      r="10"
                      fill="none"
                      stroke={theme.accentSoft}
                      strokeWidth="1.8"
                      opacity="0"
                    />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </>
  );
}
