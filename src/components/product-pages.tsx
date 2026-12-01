import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Boxes,
  Store,
  Network,
  HeartPulse,
  Headphones,
  Monitor,
  Smartphone,
  ShieldCheck,
  Settings,
  BarChart3,
  Truck,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  HeroProduct,
  DesktopPreview,
  DevicePreview,
  MobilePreview,
  type PreviewView,
} from "./erp-preview";
import {
  Workflow,
  IntegrationsStrip,
  ServicesSection,
  Implementation,
  CheckList,
  ModuleCatalog,
} from "./marketing-sections";
import { DemoCTA } from "./site-shell";
import { modules } from "@/lib/site-data";
export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Built for your business. Connected for growth.</span>
            <h1>
              Your whole business.
              <br />
              <span>One connected ERP.</span>
            </h1>
            <p className="hero-copy">
              Bring sales, stock, purchasing, payments and everyday operations together. Get a
              clearer view of your business—with ProPoint Inventory ERP.
            </p>
            <div className="hero-actions">
              <Button asChild variant="hero">
                <Link to="/contact">
                  Request an ERP Demo <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="heroOutline">
                <Link to="/erp-features">Explore ERP Features</Link>
              </Button>
            </div>
            <div className="hero-note">
              <span>
                <Check /> Desktop & mobile
              </span>
              <span>
                <Check /> Configured for your business
              </span>
            </div>
          </div>
          <HeroProduct />
        </div>
      </section>
      <div className="coverage">
        <div className="container coverage-inner">
          <span className="coverage-label">
            CONNECTED TECHNOLOGY.
            <br />
            PRACTICAL SOLUTIONS.
          </span>
          {[
            { name: "Inventory ERP", icon: Boxes },
            { name: "Point of Sale", icon: Store },
            { name: "Integrations & APIs", icon: Network },
            { name: "Healthcare Systems", icon: HeartPulse },
            { name: "Implementation & Support", icon: Headphones },
          ].map((i) => (
            <span className="coverage-item" key={i.name}>
              <i.icon />
              {i.name}
            </span>
          ))}
        </div>
      </div>
      <Workflow />
      <section className="section feature-band">
        <div className="container two-col">
          <div>
            <span className="eyebrow">ProPoint Inventory ERP</span>
            <h2>
              A clearer picture.
              <br />A more connected operation.
            </h2>
            <p className="body-copy">
              Know what you have, what’s moving and what needs your attention. Bring your teams
              together with an ERP built around real business workflows.
            </p>
            <CheckList
              items={[
                "Stock visibility across stores and warehouses",
                "Connected sales, purchasing and payment records",
                "Useful reports for better-informed decisions",
                "Desktop and mobile access for your teams",
              ]}
            />
            <Button asChild variant="hero">
              <Link to="/inventory-erp">
                Discover Inventory ERP <ArrowRight />
              </Link>
            </Button>
          </div>
          <div>
            <p className="mobile-scroll-note">
              Scroll to explore the illustrative inventory workspace.
            </p>
            <div className="preview-window">
              <DesktopPreview initialView="inventory" />
            </div>
            <p className="product-label">Product preview · Multi-location inventory</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Your systems, working together</span>
            <h2>Connected beyond the ERP.</h2>
            <p>
              Bring payment, banking, tax invoicing and your existing systems into the workflow.
              Less duplication. A more complete picture.
            </p>
          </div>
          <IntegrationsStrip />
          <Link className="text-link mt-6" to="/integrations">
            Explore integration capabilities <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Made for everyday progress</span>
            <h2>More clarity. Fewer manual steps.</h2>
          </div>
          <div className="service-grid">
            {[
              {
                name: "Know your stock",
                icon: Boxes,
                copy: "See availability and movements across locations before you make the next decision.",
              },
              {
                name: "Keep work connected",
                icon: Network,
                copy: "Link purchasing, receiving, sales and finance instead of re-entering the same information.",
              },
              {
                name: "Stay in the picture",
                icon: Smartphone,
                copy: "Bring useful reporting and mobile access to managers and teams beyond the office.",
              },
            ].map((i) => (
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
      <ServicesSection />
      <Implementation />
      <DemoCTA />
    </>
  );
}
const faq = [
  [
    "Can the ERP be configured for my business?",
    "Yes. ProPoint works with you to understand your processes, select relevant modules and configure workflows. Custom requirements, scope and availability are agreed during consultation.",
  ],
  [
    "Can I use the ERP on both desktop and mobile?",
    "Desktop and mobile views can support managers, stores, warehouses and field teams. The exact mobile features and device requirements are confirmed for your implementation.",
  ],
  [
    "Can it connect to M-Pesa, banks and eTIMS?",
    "These are configurable integration capabilities. ProPoint reviews provider requirements, existing systems and the proposed workflows before confirming specific connections.",
  ],
  [
    "How does implementation work?",
    "Implementation includes consultation, configuration, integration, training, rollout and ongoing support. The timeline and approach depend on your organisation and agreed scope.",
  ],
  [
    "What about security, hosting and backups?",
    "Access controls, hosting, backup arrangements and recovery plans are defined for your deployment. Service levels and security responsibilities are confirmed before rollout, rather than assumed as universal guarantees.",
  ],
  [
    "How much does the ERP cost?",
    "Pricing depends on modules, users, configuration, integrations and support requirements. Request a consultation for a proposal matched to your business.",
  ],
];
export function InventoryPage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">ProPoint Inventory ERP</span>
            <h1>
              From stock to sale.
              <br />
              <span>Everything connected.</span>
            </h1>
            <p className="hero-copy">
              One workspace for inventory, purchasing, sales, finance and fulfilment. Configure your
              ERP around your business—not the other way around.
            </p>
            <div className="hero-actions">
              <Button asChild variant="hero">
                <Link to="/contact">
                  Request a Demo <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="heroOutline">
                <Link to="/erp-features">View Features</Link>
              </Button>
            </div>
            <div className="hero-note">
              <span>
                <Monitor /> Desktop workspace
              </span>
              <span>
                <Smartphone /> Mobile access
              </span>
            </div>
          </div>
          <HeroProduct />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading mx-auto text-center">
            <span className="eyebrow justify-center">A real view of your work</span>
            <h2>At your desk. On the move.</h2>
            <p>Explore illustrative desktop and mobile workspaces.</p>
          </div>
          <DevicePreview />
        </div>
      </section>
      <section className="section feature-band">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The whole workflow</span>
            <h2>One journey. No disconnected steps.</h2>
            <p>Bring procurement, stock, sales and fulfilment into a shared operational picture.</p>
          </div>
          <div className="steps">
            {[
              "Procure",
              "Receive & stock",
              "Sell",
              "Collect payment",
              "Report",
              "Fulfil & deliver",
            ].map((n, i) => (
              <div className="step" key={n}>
                <span className="step-number">0{i + 1}</span>
                <h3>{n}</h3>
                <p>
                  {
                    [
                      "Request, approve and order.",
                      "Receive goods and update stock.",
                      "Quote, order and invoice.",
                      "Track configured payment workflows.",
                      "Review business activity.",
                      "Dispatch and follow delivery.",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeaturesExplorer />
      <section className="section feature-band">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Mobile, where it matters</span>
            <h2>Your operations don’t stop at the office.</h2>
            <p className="body-copy">
              Put useful information in the hands of the people who need it, across stores,
              warehouses and delivery routes.
            </p>
            <CheckList
              items={[
                "Look up inventory by product and location",
                "Access manager summaries and approvals",
                "Follow field sales and delivery activity",
              ]}
            />
            <Button asChild variant="heroOutline">
              <Link to="/contact">
                Discuss mobile workflows <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="preview-phones">
            <MobilePreview initialView="inventory" />
            <MobilePreview initialView="delivery" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Payment and integration capabilities</span>
            <h2>Your ERP is part of a bigger picture.</h2>
            <p>Configure connections to payment, banking, POS, eTIMS and existing systems.</p>
          </div>
          <IntegrationsStrip />
          <Link to="/integrations" className="text-link mt-5">
            See integration options <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="section feature-band">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Configured around you</span>
            <h2>
              A practical fit.
              <br />
              Not a one-size-fits-all system.
            </h2>
            <p className="body-copy">
              Select modules, adapt processes and define the right deployment with ProPoint. Your
              requirements shape the implementation.
            </p>
            <CheckList
              items={[
                "Role-based access and workflow configuration",
                "Hosting, backups and recovery planning",
                "Custom integrations and agreed feature adaptations",
                "Training and ongoing technical support",
              ]}
            />
          </div>
          <div className="about-values grid-cols-1">
            <div className="flex gap-5">
              <ShieldCheck className="size-9 text-primary shrink-0" />
              <div>
                <h3 className="mt-0">Security & reliability</h3>
                <p>
                  Access policies, backup schedules and service-level targets are agreed for your
                  deployment.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <Settings className="size-9 text-primary shrink-0" />
              <div>
                <h3 className="mt-0">Your processes, considered</h3>
                <p>Configuration and customisation are scoped with your team before rollout.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Implementation />
      <section className="section border-t border-border">
        <div className="container faq">
          <h2>Questions, answered.</h2>
          <Accordion type="single" collapsible>
            {faq.map(([q, a], i) => (
              <AccordionItem key={q} value={`faq-${i}`}>
                <AccordionTrigger className="text-[15px] py-5">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <DemoCTA />
    </>
  );
}
const tabs = [
  { id: "inventory", name: "Inventory", description: modules[0].description },
  { id: "sales", name: "Sales & POS", description: modules[1].description },
  { id: "purchasing", name: "Purchasing", description: modules[2].description },
  { id: "production", name: "Production & recipes", description: modules[5].description },
  { id: "customers", name: "Customers", description: modules[8].description },
] as const;
export function FeaturesExplorer() {
  const [tab, setTab] = useState<PreviewView>("inventory");
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Connected modules. Practical workflows.</span>
          <h2>Built for the work behind your business.</h2>
        </div>
        <div className="module-tabs" role="group" aria-label="ERP module previews">
          {tabs.map((t) => (
            <Button
              key={t.id}
              variant={t.id === tab ? "default" : "outline"}
              aria-pressed={t.id === tab}
              onClick={() => setTab(t.id)}
            >
              {t.name}
            </Button>
          ))}
        </div>
        <p className="module-description">{tabs.find((t) => t.id === tab)?.description}</p>
        <p className="mobile-scroll-note">
          Scroll the workspace horizontally to explore the full product preview.
        </p>
        <div className="preview-window">
          <DesktopPreview key={tab} initialView={tab} />
        </div>
        <p className="product-label">
          Illustrative interface · Sample products, suppliers and figures
        </p>
        <Link className="text-link mt-6" to="/erp-features">
          See every ERP module <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
export function FeaturesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Inventory ERP features</span>
          <h1>
            Every workflow.
            <br />A place in your ERP.
          </h1>
          <p>
            Connect the modules your business needs—from the first purchase request to management
            reporting.
          </p>
          <div className="hero-actions">
            <Button asChild variant="hero">
              <Link to="/contact">
                Find your ERP fit <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline">
              <Link to="/inventory-erp">Product overview</Link>
            </Button>
          </div>
        </div>
      </section>
      <FeaturesExplorer />
      <section className="section feature-band">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The complete module picture</span>
            <h2>One system. Your combination.</h2>
            <p>Module availability and configuration are confirmed against your requirements.</p>
          </div>
          <ModuleCatalog />
        </div>
      </section>
      <Implementation />
      <DemoCTA />
    </>
  );
}
