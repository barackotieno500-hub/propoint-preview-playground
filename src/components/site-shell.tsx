import { useState, useEffect, useRef } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X, ChevronDown, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="ProPoint Technologies home">
      <span className="logo-mark">P</span>
      <span>
        <span className="logo-name">ProPoint</span>
        <span className="logo-sub">TECHNOLOGIES</span>
      </span>
    </Link>
  );
}
const links = [
  { to: "/", label: "Home" },
  { to: "/inventory-erp", label: "Inventory ERP" },
  { to: "/integrations", label: "Integrations" },
  { to: "/solutions", label: "Solutions" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About us" },
] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setOpen(false);
    setMore(false);
  }, [pathname]);
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setMore(false);
      }
    }
    function outside(e: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMore(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="nav" aria-label="Main navigation">
          {links.map((link) =>
            link.to === "/services" ? (
              <div className="nav-menu" ref={menuRef} key={link.to}>
                <Button
                  variant="ghost"
                  className="nav-trigger p-0"
                  onClick={() => setMore(!more)}
                  aria-expanded={more}
                  aria-controls="service-menu"
                >
                  Services <ChevronDown className="size-3" />
                </Button>
                {more && (
                  <div className="nav-dropdown" id="service-menu">
                    <Link to="/services">All services</Link>
                    <Link to="/healthcare">Healthcare systems</Link>
                    <Link to="/erp-features">ERP features</Link>
                    <Link to="/contact">Talk to ProPoint</Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className={pathname === link.to ? "active" : ""}
                aria-current={pathname === link.to ? "page" : undefined}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
        <Button asChild variant="default" className="header-cta h-11 px-5">
          <Link to="/contact">
            Request a Demo <ArrowRight />
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-links" id="mobile-menu" aria-label="Mobile navigation">
          {[
            ...links,
            { to: "/erp-features", label: "ERP Features" },
            { to: "/healthcare", label: "Healthcare Systems" },
            { to: "/contact", label: "Request a Demo" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className={pathname === l.to ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
export function DemoCTA() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>A clearer view of your business starts here.</h2>
          <p>Let’s explore an ERP that works the way you do.</p>
        </div>
        <Button asChild variant="inverse">
          <Link to="/contact">
            Request an ERP Demo <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Connecting people, processes and data with practical, scalable technology.</p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4" /> Kenya & East Africa
            </p>
          </div>
          <div>
            <h4>COMPANY</h4>
            <Link to="/about">About ProPoint</Link>
            <Link to="/services">Our services</Link>
            <Link to="/solutions">Solutions & industries</Link>
            <Link to="/contact">Contact us</Link>
          </div>
          <div>
            <h4>OUR SOLUTIONS</h4>
            <Link to="/inventory-erp">Inventory ERP</Link>
            <Link to="/erp-features">ERP features</Link>
            <Link to="/healthcare">Healthcare systems</Link>
            <Link to="/integrations">Integrations & APIs</Link>
          </div>
          <div>
            <h4>LET’S CONNECT</h4>
            <a href="mailto:info@propointtech.co.ke">
              <span className="flex items-center gap-2">
                <Mail className="size-4" /> info@propointtech.co.ke
              </span>
            </a>
            <p>
              Have a workflow to simplify?
              <br />
              We’re ready to listen.
            </p>
            <Link to="/contact">Request a demo →</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ProPoint Technologies. All rights reserved.</span>
          <span>Practical technology. Connected business.</span>
        </div>
      </div>
    </footer>
  );
}
