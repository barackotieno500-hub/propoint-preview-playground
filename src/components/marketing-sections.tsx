import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Boxes,
  ShoppingCart,
  Wallet,
  Users,
  Factory,
  Truck,
  ClipboardList,
  Network,
} from "lucide-react";
import { modules, services, implementation } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { BusinessHero } from "./business-hero";
import { businessImages } from "@/lib/business-images";
export function Workflow() {
  const items = [
    {
      name: "Sales & customers",
      icon: ShoppingCart,
      copy: "From the first quotation to the final invoice.",
    },
    {
      name: "Purchasing & suppliers",
      icon: ClipboardList,
      copy: "Order, receive and keep your suppliers in sync.",
    },
    {
      name: "Inventory & warehouses",
      icon: Boxes,
      copy: "The right stock, in the right place, at the right time.",
    },
    {
      name: "Finance & payments",
      icon: Wallet,
      copy: "Follow the money alongside your operations.",
    },
    {
      name: "People & payroll",
      icon: Users,
      copy: "Bring employee and workforce records together.",
    },
    {
      name: "Production & recipes",
      icon: Factory,
      copy: "Connect materials, production and cost visibility.",
    },
    {
      name: "Delivery & field teams",
      icon: Truck,
      copy: "Keep fulfilment moving, even beyond the office.",
    },
    {
      name: "Reports & insights",
      icon: Network,
      copy: "See the bigger picture. Make informed decisions.",
    },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="section-top">
          <div className="section-heading">
            <span className="eyebrow">One connected business</span>
            <h2>Less switching. More doing.</h2>
            <p>
              Your teams don’t work in silos. Your software shouldn’t either.
              <br />
              Connect everyday workflows in one practical system.
            </p>
          </div>
          <Link className="text-link" to="/erp-features">
            Explore all ERP modules <ArrowRight />
          </Link>
        </div>
        <div className="workflow-grid">
          {items.map((i) => (
            <div className="workflow-item" key={i.name}>
              <div className="icon-box">
                <i.icon />
              </div>
              <h3>{i.name}</h3>
              <p>{i.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function IntegrationsStrip() {
  return (
    <>
      <div className="integration-row">
        {[
          { name: "M-PESA", sub: "Mobile money workflows", cls: "mpesa" },
          { name: "Banks", sub: "Banking & reconciliation", cls: "" },
          { name: "eTIMS", sub: "Tax invoicing workflows", cls: "etims" },
          { name: "POS", sub: "Connected checkout", cls: "" },
          { name: "APIs", sub: "Your systems, connected", cls: "" },
        ].map((i) => (
          <div className="integration-tile" key={i.name}>
            <span className={`integration-word ${i.cls}`}>{i.name}</span>
            <small>{i.sub}</small>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Integration capabilities are configured to your requirements. Specific connections and
        availability are confirmed during consultation.
      </p>
    </>
  );
}
export function ServicesSection() {
  return (
    <section className="section feature-band">
      <div className="container">
        <div className="section-top">
          <div className="section-heading">
            <span className="eyebrow">Beyond inventory ERP</span>
            <h2>
              The right technology.
              <br />
              The right implementation partner.
            </h2>
            <p>
              Enterprise systems are just one part of the picture. ProPoint brings your wider
              technology needs together.
            </p>
          </div>
          <Link to="/services" className="text-link">
            All ProPoint services <ArrowRight />
          </Link>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <article key={s.name} className="service-card bg-background">
              <div className="icon-box">
                <s.icon />
              </div>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <Link className="text-link" to={s.to}>
                Explore solution <ArrowRight />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Implementation() {
  const copy = [
    "Understand your goals and workflows.",
    "Shape the system around your processes.",
    "Connect payments and existing systems.",
    "Give your people confidence to use it.",
    "Plan a practical transition to your ERP.",
    "Keep improving with technical support.",
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">With you, from day one</span>
          <h2>
            Software is the start.
            <br />
            Support makes it work.
          </h2>
          <p>
            From the first conversation to everyday operations, ProPoint helps you get the most from
            your technology.
          </p>
        </div>
        <div className="steps">
          {implementation.map((s, i) => (
            <div className="step" key={s}>
              <span className="step-number">0{i + 1}</span>
              <h3>{s}</h3>
              <p>{copy[i]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((i) => (
        <li key={i}>
          <Check />
          {i}
        </li>
      ))}
    </ul>
  );
}
export function ModuleCatalog() {
  return (
    <div className="module-catalog">
      {modules.map((m) => (
        <div className="industry-item" key={m.id}>
          <div className="icon-box shrink-0">
            <m.icon />
          </div>
          <div>
            <h3>{m.name}</h3>
            <p>{m.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  const gallery = eyebrow.includes("About") || eyebrow.includes("industries");
  const sector = eyebrow.includes("Funsoft") ? "healthcare" : eyebrow.includes("services") ? "manufacturing" : "distribution";
  return (
    <BusinessHero
      eyebrow={eyebrow}
      title={title}
      description={description}
      images={gallery ? businessImages : businessImages.filter((item) => item.id === sector)}
    />
  );
}
