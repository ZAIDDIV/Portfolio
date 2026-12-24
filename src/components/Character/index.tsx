import { useEffect, useRef } from "react";
import { useLoading } from "../../context/LoadingProvider";
import { setProgress } from "../Loading";
import { setAllTimeline } from "../utils/GsapScroll";

const VIEWS = ["images/zaid_l.webp", "images/zaid_c.webp", "images/zaid_r.webp"];

const CharacterModel = () => {
  const { setLoading } = useLoading();
  const imgs = useRef<(HTMLImageElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = setProgress((v) => setLoading(v));
    let target = 0;
    let current = 0;
    let frame = 0;
    const show = (pos: number) => {
      // pos: -1 (looking left) .. 1 (looking right)
      const p = Math.max(-1, Math.min(1, pos));
      const raw = [Math.max(0, -p), 1 - Math.abs(p), Math.max(0, p)].map((v) => v * v);
      const sum = raw[0] + raw[1] + raw[2] || 1;
      const w = raw.map((v) => v / sum);
      imgs.current.forEach((el, i) => el && (el.style.opacity = String(w[i])));
    };
    const onMove = (e: MouseEvent) => {
      target = (e.clientX / window.innerWidth) * 2 - 1;
    };
    const onTouch = (e: TouchEvent) => {
      target = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
    };
    const tick = () => {
      current += (target - current) * 0.1;
      show(current);
      frame = requestAnimationFrame(tick);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("touchmove", onTouch, { passive: true });
    show(0);
    tick();

    let cancelled = false;
    Promise.all(
      VIEWS.map(
        (src) =>
          new Promise<void>((res) => {
            const i = new Image();
            i.onload = i.onerror = () => res();
            i.src = src;
          })
      )
    ).then(() => {
      if (cancelled) return;
      setAllTimeline();
      progress.loaded().then(() => {
        wrap.current?.classList.add("zaid-visible");
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("touchmove", onTouch);
      progress.clear();
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model zaid-model" ref={wrap}>
        <div className="character-rim"></div>
        {VIEWS.map((src, i) => (
          <img
            key={src}
            ref={(el) => (imgs.current[i] = el)}
            src={src}
            alt={i === 1 ? "ZAID" : ""}
            draggable={false}
          />
        ))}
      </div>
    </div>
  );
};

export default CharacterModel;
