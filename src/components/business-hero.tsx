import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessImages, type BusinessImage } from "@/lib/business-images";

export function BusinessHero({
  eyebrow, title, description, images = businessImages, product = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  images?: readonly BusinessImage[];
  product?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const slide = images[active] ?? images[0];
  const playing = !paused && !reducedMotion;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    const visibility = () => setHidden(document.hidden);
    update();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || interacting || hidden || images.length < 2) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % images.length), 6000);
    return () => window.clearInterval(timer);
  }, [active, playing, interacting, hidden, images.length]);

  if (!slide) return null;
  const select = (index: number) => {
    setActive((index + images.length) % images.length);
    setPaused(true);
  };

  return (
    <section className="business-hero" aria-label="Business sectors" aria-roledescription={images.length > 1 ? "carousel" : undefined}
      onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
      <div className="business-backdrops" aria-hidden="true">
        {images.map((item, index) => (
          <img key={item.id} src={item.image} alt="" width={1536} height={1024}
            loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"}
            className={`business-backdrop ${index === active ? "is-active" : ""}`} />
        ))}
      </div>
      <div className="business-shade" />
      <div className="container business-hero-inner">
        <div className="business-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="hero-actions">
            <Button asChild variant="hero"><Link to="/contact">{product ? "Request an ERP Demo" : "Request a consultation"}<ArrowRight /></Link></Button>
            <Button asChild variant="heroOutline" className="photo-outline"><Link to={product ? "/erp-features" : "/inventory-erp"}>{product ? "Explore ERP Features" : "Explore Inventory ERP"}</Link></Button>
          </div>
          <span className="business-market">Kenya & East Africa</span>
        </div>
        <div className="business-gallery-footer">
          <div className="business-caption" aria-live={playing ? "off" : "polite"}>
            <span className="business-counter">{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
            <div><Link to={slide.to}>{slide.name}<ArrowRight /></Link><p>{slide.detail}</p></div>
          </div>
          {images.length > 1 && <div className="business-gallery-controls">
            <div className="business-gallery-dots" role="group" aria-label="Choose a business sector">
              {images.map((item, index) => <Button key={item.id} variant="ghost" size="icon" className="gallery-dot" title={item.name} aria-label={`Show ${item.name}`} aria-pressed={index === active} onClick={() => select(index)}><span /></Button>)}
            </div>
            <Button variant="ghost" size="icon" className="gallery-control" title="Previous image" aria-label="Previous image" onClick={() => select(active - 1)}><ArrowLeft /></Button>
            <Button variant="ghost" size="icon" className="gallery-control" title={playing ? "Pause gallery" : "Play gallery"} aria-label={playing ? "Pause gallery" : "Play gallery"} onClick={() => { if (reducedMotion) setReducedMotion(false); setPaused(playing); }}>{playing ? <Pause /> : <Play />}</Button>
            <Button variant="ghost" size="icon" className="gallery-control" title="Next image" aria-label="Next image" onClick={() => select(active + 1)}><ArrowRight /></Button>
          </div>}
        </div>
        <span className="business-image-note">Illustrative business imagery</span>
      </div>
    </section>
  );
}