import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Network,
  Smartphone,
  Building2,
  CreditCard,
  Receipt,
  Code2,
  HeartPulse,
  Stethoscope,
  FlaskConical,
  Pill,
  ScanLine,
  Server,
  Settings,
  Headphones,
  Users,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageHero,
  IntegrationsStrip,
  CheckList,
  Implementation,
  ServicesSection,
} from "./marketing-sections";
import { DemoCTA } from "./site-shell";
import { industries } from "@/lib/site-data";
import { businessImages } from "@/lib/business-images";
export function IntegrationsPage() {
  const items = [
    {
      name: "M-Pesa & mobile money",
      icon: Smartphone,
      copy: "Configure collection workflows and connect payment references to sales and customer records.",
    },
    {
      name: "Bank integrations",
      icon: Building2,
      copy: "Explore banking, statement import and reconciliation workflows matched to your bank’s available interfaces.",
    },
    {
      name: "Payment providers",
      icon: CreditCard,
      copy: "Connect supported payment services and follow payment status alongside orders and invoices.",
    },
    {
      name: "eTIMS workflows",
      icon: Receipt,
      copy: "Plan tax invoicing integrations around applicable requirements and the interfaces available to your business.",
    },
    {
      name: "Point of sale",
      icon: Network,
      copy: "Link checkout, receipts, stock movements and payment methods with your ERP records.",
    },
    {
      name: "APIs & existing systems",
      icon: Code2,
      copy: "Exchange data with other business applications using scoped APIs and agreed integration requirements.",
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Integrations & APIs"
        title="Less re-entering. More connecting."
        description="Bring the systems your business relies on into a connected workflow—from payments and banks to tax invoicing and checkout."
      />
      <section className="section">
        <div className="container">
          <IntegrationsStrip />
          <div className="service-grid mt-12">
            {items.map((i) => (
              <article className="service-card" key={i.name}>
                <div className="icon-box">
                  <i.icon />
                </div>
                <h3>{i.name}</h3>
                <p>{i.copy}</p>
                <Link to="/contact" className="text-link">
                  Discuss this integration <ArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section feature-band">
        <div className="container two-col">
          <div>
            <span className="eyebrow">A considered connection</span>
            <h2>
              Define the workflow.
              <br />
              Then connect the systems.
            </h2>
            <p className="body-copy">
              ProPoint reviews the data, provider requirements and operational processes before
              proposing an integration.
            </p>
          </div>
          <CheckList
            items={[
              "Confirm provider access and interface availability",
              "Agree data mapping and payment references",
              "Define permissions, exceptions and reconciliation",
              "Test the workflow with your team before rollout",
            ]}
          />
        </div>
      </section>
      <Implementation />
      <DemoCTA />
    </>
  );
}
export function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions & industries"
        title="Solutions for your industry"
        description="Explore capabilities for your operational context. These are illustrative audiences—not claims of specific deployments."
      />
      <section className="section">
        <div className="container industry-list">
          {industries.map((i) => (
            <article className="industry-item" key={i.name}>
              <img
                className="industry-photo"
                src={businessImages.find((image) => image.id === ({ "Retail & distribution": "retail", "Healthcare": "healthcare", "Hospitality & food operations": "hospitality", "Manufacturing": "manufacturing", "Field sales & delivery": "delivery" }[i.name]))?.image}
                alt={i.name}
                width={1536} height={1024} loading="lazy"
              />
              <div>
                <h3>{i.name}</h3>
                <p>{i.description}</p>
                <p className="text-xs font-medium">{i.modules}</p>
                <Link
                  to={i.name === "Healthcare" ? "/healthcare" : "/inventory-erp"}
                  className="text-link"
                >
                  Explore relevant capabilities <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section feature-band">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Your organisation comes first</span>
            <h2>
              Start with your processes.
              <br />
              Not a software checklist.
            </h2>
            <p className="body-copy">
              Your locations, teams and daily workflows shape the right combination of ERP,
              integrations and services.
            </p>
          </div>
          <CheckList
            items={[
              "Review how your teams work today",
              "Identify disconnected records and manual steps",
              "Choose modules and integrations with a purpose",
              "Plan configuration, training and ongoing support",
            ]}
          />
        </div>
      </section>
      <ServicesSection />
      <DemoCTA />
    </>
  );
}
export function HealthcarePage() {
  const items = [
    {
      name: "Patient administration",
      icon: Users,
      copy: "Organise registration, patient records, appointments and administrative workflows.",
    },
    {
      name: "Clinical workflows",
      icon: Stethoscope,
      copy: "Support connected consultation and care records across relevant departments.",
    },
    {
      name: "Laboratory & radiology",
      icon: FlaskConical,
      copy: "Connect requests, results and departmental activity with patient and billing workflows.",
    },
    {
      name: "Pharmacy & inventory",
      icon: Pill,
      copy: "Manage medicine records, dispensing and stock visibility within the care journey.",
    },
    {
      name: "Billing & finance",
      icon: Receipt,
      copy: "Bring service charges, accounts and payment workflows into one administrative picture.",
    },
    {
      name: "Management & reporting",
      icon: HeartPulse,
      copy: "Give administrators visibility into operational activity and agreed reporting needs.",
    },
  ];
  return (
    <>
      <PageHero
        eyebrow="Funsoft HMIS / ERP"
        title="Funsoft Healthcare HMIS / ERP"
        description="Healthcare information systems for hospitals and clinics, connecting patient administration, departments, pharmacy, billing and management."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">One connected care operation</span>
            <h2>From registration to reporting.</h2>
            <p>
              ProPoint helps configure and implement healthcare workflows around your organisation’s
              requirements.
            </p>
          </div>
          <div className="service-grid">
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
      <section className="section feature-band">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Implementation that considers your people</span>
            <h2>
              Your departments.
              <br />A shared operational picture.
            </h2>
            <p className="body-copy">
              Connect the information that supports your teams, while defining appropriate access
              and responsibilities for the deployment.
            </p>
          </div>
          <CheckList
            items={[
              "Map patient, clinical and administrative workflows",
              "Confirm departmental modules and integrations",
              "Agree access controls and data-handling responsibilities",
              "Train teams and plan ongoing technical support",
            ]}
          />
        </div>
      </section>
      <Implementation />
      <DemoCTA />
    </>
  );
}
export function ServicesPage() {
  const items = [
    {
      name: "Enterprise systems & ERP",
      icon: Settings,
      copy: "Configure operational systems around inventory, sales, finance, people and production.",
      to: "/inventory-erp",
    },
    {
      name: "Healthcare information systems",
      icon: HeartPulse,
      copy: "Implement connected hospital and clinic workflows with Funsoft HMIS / ERP.",
      to: "/healthcare",
    },
    {
      name: "Systems & payment integration",
      icon: Network,
      copy: "Connect APIs, M-Pesa workflows, banking, eTIMS, POS and existing systems.",
      to: "/integrations",
    },
    {
      name: "Custom web & mobile software",
      icon: Code2,
      copy: "Build applications around specific business processes and agreed requirements.",
      to: "/contact",
    },
    {
      name: "Infrastructure & hosting",
      icon: Server,
      copy: "Plan infrastructure, hosting, deployment and maintenance for your technology environment.",
      to: "/contact",
    },
    {
      name: "Digital transformation",
      icon: Compass,
      copy: "Review processes, prioritise improvements and plan practical technology change.",
      to: "/contact",
    },
    {
      name: "CRM & customer management",
      icon: Users,
      copy: "Bring customer records, sales history and follow-up activity into a connected system.",
      to: "/erp-features",
    },
    {
      name: "Implementation & training",
      icon: Settings,
      copy: "Move from requirements to configuration, integration, training and a considered rollout.",
      to: "/contact",
    },
    {
      name: "Maintenance & technical support",
      icon: Headphones,
      copy: "Keep your systems useful with ongoing support and agreed maintenance arrangements.",
      to: "/contact",
    },
  ] as const;
  return (
    <>
      <PageHero
        eyebrow="ProPoint services"
        title="Practical technology. From idea to everyday use."
        description="Enterprise systems, custom software and ICT services that connect your people, processes and data—with implementation and support alongside them."
      />
      <section className="section">
        <div className="container service-grid">
          {items.map((i) => (
            <article className="service-card" key={i.name}>
              <div className="icon-box">
                <i.icon />
              </div>
              <h3>{i.name}</h3>
              <p>{i.copy}</p>
              <Link to={i.to} className="text-link">
                {i.to === "/contact" ? "Discuss your requirements" : "Explore solution"}{" "}
                <ArrowRight />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <Implementation />
      <DemoCTA />
    </>
  );
}
export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ProPoint Technologies"
        title="ProPoint Technologies"
        description="ProPoint Technologies provides practical, scalable ICT solutions for organisations in Kenya and East Africa—from enterprise systems to implementation and ongoing support."
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Practical by purpose</span>
            <h2>Technology should make business clearer.</h2>
          </div>
          <div>
            <p className="body-copy">
              Disconnected systems create extra work. ProPoint’s approach is to connect the
              operational picture—with systems, integrations and support shaped around the
              organisation.
            </p>
            <p className="body-copy mt-5">
              Our capabilities span Inventory ERP, healthcare information systems, custom web and
              mobile software, infrastructure and digital transformation. Configuration, training
              and ongoing support are part of making technology useful.
            </p>
          </div>
        </div>
      </section>
      <section className="section feature-band">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">How we approach the work</span>
            <h2>Clear thinking. Connected delivery.</h2>
          </div>
          <div className="about-values">
            {[
              {
                name: "Understand the business",
                copy: "Start with the people, processes and requirements—not assumptions about the software.",
              },
              {
                name: "Connect what matters",
                copy: "Bring the right workflows and information together, with room for agreed customisation.",
              },
              {
                name: "Support everyday use",
                copy: "Make training, implementation and technical support part of the conversation from the start.",
              },
            ].map((i) => (
              <div key={i.name}>
                <h3>{i.name}</h3>
                <p>{i.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ServicesSection />
      <DemoCTA />
    </>
  );
}
