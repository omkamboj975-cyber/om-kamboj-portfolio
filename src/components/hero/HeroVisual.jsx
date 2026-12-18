import { Component, lazy, Suspense, useMemo, useRef } from "react";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import HeroFallback from "./HeroFallback";

// The Three.js scene lives in its own chunk so the initial paint stays light.
const HeroScene = lazy(() => import("./HeroScene"));

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(context);
  } catch {
    return false;
  }
}

class VisualErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("Hero 3D visual unavailable — showing static artwork.", error);
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Decorative hero artwork with three graceful tiers:
 * interactive WebGL scene → static SVG while loading → static SVG when
 * WebGL is missing or reduced motion is requested.
 */
export function HeroVisual() {
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { rootMargin: "80px" });
  const reducedMotion = usePrefersReducedMotion();
  const webgl = useMemo(() => supportsWebGL(), []);
  const canRenderScene = webgl && !reducedMotion;

  return (
    <div
      ref={wrapRef}
      data-hero-visual={canRenderScene ? "scene" : "fallback"}
      className="h-full w-full"
      aria-hidden="true"
    >
      {canRenderScene ? (
        <VisualErrorBoundary fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <HeroScene active={inView} />
          </Suspense>
        </VisualErrorBoundary>
      ) : (
        <HeroFallback />
      )}
    </div>
  );
}

export default HeroVisual;
