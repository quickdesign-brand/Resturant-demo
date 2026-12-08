import SmoothScroll from "./components/SmoothScroll";
import GlowCursor from "./components/GlowCursor";
import Home from "./pages/Home";

export default function App() {
  return (
    <SmoothScroll>
      <GlowCursor
        color="#D4AF37"
        secondaryColor="#B8860B"
        intensity={1.5}
        trailWidth={2.5}
        linger={1.2}
        glow={1.6}
        hotspot={1.0}
        followSpeed={0.65}
        clickBurst={true}
        quality="high"
        maxDevicePixelRatio={2}
        theme="dark"
      >
        <Home />
      </GlowCursor>
    </SmoothScroll>
  );
}
