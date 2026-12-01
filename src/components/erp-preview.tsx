import { useState } from "react";
import {
  Boxes,
  ShoppingCart,
  BarChart3,
  ClipboardList,
  Factory,
  Contact,
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  Wallet,
  Package,
  Home,
  Truck,
  MapPin,
  Plus,
  Check,
  Smartphone,
  Monitor,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products, formatKsh } from "@/lib/site-data";
import { Logo } from "./site-shell";
export type PreviewView =
  "dashboard" | "inventory" | "sales" | "purchasing" | "production" | "customers";
const previewNav = [
  { id: "dashboard", label: "Overview", icon: BarChart3 },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "sales", label: "Sales & POS", icon: ShoppingCart },
  { id: "purchasing", label: "Purchasing", icon: ClipboardList },
  { id: "production", label: "Production", icon: Factory },
  { id: "customers", label: "Customers", icon: Contact },
] as const;
export function SalesChart() {
  return (
    <svg
      className="erp-chart"
      viewBox="0 0 360 160"
      role="img"
      aria-label="Illustrative monthly sales chart from January to June"
    >
      <path className="chart-grid" d="M32 20H350 M32 60H350 M32 100H350 M32 140H350" />
      <text className="chart-text" x="0" y="24">
        600k
      </text>
      <text className="chart-text" x="0" y="64">
        400k
      </text>
      <text className="chart-text" x="0" y="104">
        200k
      </text>
      <path
        className="chart-area"
        d="M32 115 C52 115 64 100 85 100 S125 120 145 85 S170 90 192 72 S223 80 242 47 S270 57 290 35 S325 40 350 13 L350 140H32Z"
      />
      <path
        className="chart-line"
        d="M32 115 C52 115 64 100 85 100 S125 120 145 85 S170 90 192 72 S223 80 242 47 S270 57 290 35 S325 40 350 13"
      />
      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
        <text key={m} className="chart-text" x={32 + i * 60} y="156">
          {m}
        </text>
      ))}
    </svg>
  );
}
function Kpis({ mobile = false }: { mobile?: boolean }) {
  const data = mobile
    ? [
        ["Today’s sales", "KSh 48,250"],
        ["Stock items", "1,248"],
        ["Orders", "32"],
        ["Collections", "KSh 36,800"],
      ]
    : [
        ["Total sales", "KSh 1,284,500"],
        ["Inventory value", "KSh 3,642,800"],
        ["Sales orders", "248"],
        ["Receivables", "KSh 186,400"],
      ];
  return (
    <div className="erp-kpis">
      {data.map(([name, value], i) => (
        <div className="erp-kpi" key={name}>
          <span className="kpi-caption">
            {name}
            {i === 0 ? (
              <Wallet />
            ) : i === 1 ? (
              <Boxes />
            ) : i === 2 ? (
              <ShoppingCart />
            ) : (
              <BarChart3 />
            )}
          </span>
          <strong className="kpi-value">{value}</strong>
          <span className="kpi-change">{i === 1 ? "Across 3 locations" : "↗ Sample overview"}</span>
        </div>
      ))}
    </div>
  );
}
function Overview() {
  return (
    <>
      <h3 className="erp-title">Business overview</h3>
      <p className="erp-subtitle">Good morning, Alex. Here’s your business at a glance.</p>
      <Kpis />
      <div className="erp-panels">
        <div className="erp-panel">
          <h4 className="flex justify-between">
            Sales performance{" "}
            <span className="text-muted-foreground font-normal">Jan – Jun 2026</span>
          </h4>
          <SalesChart />
        </div>
        <div className="erp-panel">
          <h4>
            Low-stock alerts <span className="status low">3 items</span>
          </h4>
          {[
            ["Pishori Rice 5kg", "18 left"],
            ["Mumias Sugar 2kg", "12 left"],
            ["Milk 500ml", "8 left"],
          ].map(([name, qty]) => (
            <div className="stock-row" key={name}>
              <span className="stock-icon">
                <Package />
              </span>
              <span className="flex-1">
                {name}
                <small className="block text-muted-foreground">Nairobi warehouse</small>
              </span>
              <span className="status low">{qty}</span>
            </div>
          ))}
          <p className="text-muted-foreground text-[8px] mt-3">
            Reorder levels configured per product
          </p>
        </div>
      </div>
      <div className="erp-panel mt-3">
        <h4>Recent activity</h4>
        <div className="stock-row">
          <span className="stock-icon">
            <ShoppingCart />
          </span>
          <span className="flex-1">
            Sales order SO-0248 created{" "}
            <small className="text-muted-foreground"> · Nairobi store</small>
          </span>
          <span className="text-muted-foreground">10:42 AM</span>
        </div>
        <div className="stock-row">
          <span className="stock-icon">
            <Boxes />
          </span>
          <span className="flex-1">Stock received · PO-0182</span>
          <span className="text-muted-foreground">10:15 AM</span>
        </div>
      </div>
    </>
  );
}
function Inventory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All locations");
  const rows = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      (filter === "All locations" || p.location === filter),
  );
  return (
    <>
      <h3 className="erp-title">Inventory</h3>
      <p className="erp-subtitle">Every item. Every location. One clear view.</p>
      <div className="erp-toolbar">
        <div className="erp-search">
          <Search />
          <Input
            aria-label="Search inventory products"
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          aria-label="Filter inventory location"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All locations</option>
          <option>Nairobi warehouse</option>
          <option>Mombasa store</option>
          <option>Kisumu store</option>
        </select>
      </div>
      <div className="erp-panel p-0">
        <table className="erp-table">
          <thead>
            <tr>
              <th>Product / SKU</th>
              <th>Location</th>
              <th>Qty</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.sku}>
                <td>
                  <strong>{p.name}</strong>
                  <span className="block text-muted-foreground text-[8px]">{p.sku}</span>
                </td>
                <td>{p.location}</td>
                <td>{p.qty}</td>
                <td>
                  <span className={`status ${p.status === "Low stock" ? "low" : ""}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="p-5 text-muted-foreground">No products match your search.</p>
        )}
      </div>
      <div className="erp-panels mt-4">
        <div className="erp-panel">
          <h4>Stock movements</h4>
          <div className="stock-row">
            <span>Transfer · Nairobi → Mombasa</span>
            <span>24 units</span>
          </div>
          <div className="stock-row">
            <span>Receiving · PO-0182</span>
            <span>120 units</span>
          </div>
        </div>
        <div className="erp-panel">
          <h4>Reorder indicators</h4>
          <p className="text-muted-foreground">2 items below their configured reorder level.</p>
          <span className="status low">Review purchasing</span>
        </div>
      </div>
    </>
  );
}
function Pos() {
  const [cart, setCart] = useState<number[]>([0, 2]);
  const [payment, setPayment] = useState("M-Pesa");
  const [paid, setPaid] = useState(false);
  const total = cart.reduce((sum, i) => sum + (products[i]?.price ?? 0), 0);
  return (
    <>
      <h3 className="erp-title">Sales & point of sale</h3>
      <p className="erp-subtitle">Nairobi store · Counter 01</p>
      <div className="pos-grid">
        <div className="pos-products">
          {products.slice(0, 4).map((p, i) => (
            <Button
              variant="ghost"
              className="pos-product"
              key={p.sku}
              onClick={() => {
                setCart([...cart, i]);
                setPaid(false);
              }}
            >
              <Package />
              <span>{p.name}</span>
              <strong>{formatKsh(p.price)}</strong>
              <span className="text-primary">+ Add to cart</span>
            </Button>
          ))}
        </div>
        <div className="erp-panel">
          <h4>
            Current sale <span className="status">{cart.length} items</span>
          </h4>
          {cart.map((index, i) => {
            const p = products[index];
            return p ? (
              <div className="stock-row" key={`${index}-${i}`}>
                <span>{p.name}</span>
                <strong>{formatKsh(p.price)}</strong>
                <Button
                  variant="ghost"
                  className="h-5 w-5 p-0 text-[9px]"
                  aria-label={`Remove ${p.name} ${i + 1}`}
                  onClick={() => setCart(cart.filter((_, j) => j !== i))}
                >
                  ×
                </Button>
              </div>
            ) : null;
          })}
          <div className="stock-row mt-3">
            <span>Subtotal</span>
            <strong>{formatKsh(total)}</strong>
          </div>
          <p className="text-[8px] text-muted-foreground">
            Sample prices inclusive of applicable taxes
          </p>
          <h4 className="mt-4">Payment method</h4>
          <div className="flex flex-wrap gap-1">
            {["M-Pesa", "Cash", "Card"].map((method) => (
              <Button
                key={method}
                size="sm"
                variant={payment === method ? "default" : "outline"}
                className="text-[8px] h-6 px-2"
                onClick={() => setPayment(method)}
              >
                {method}
              </Button>
            ))}
          </div>
          <Button
            className="w-full mt-4 text-[10px] h-8"
            disabled={cart.length === 0 || paid}
            onClick={() => setPaid(true)}
          >
            {paid ? (
              <>
                <Check /> Sample sale completed
              </>
            ) : (
              <>
                Complete sample sale <ArrowUpRight />
              </>
            )}
          </Button>
          {paid && (
            <p role="status" className="text-success text-[9px] mt-2">
              Illustrative receipt · {payment} · {formatKsh(total)}. No payment was collected.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
function Purchasing() {
  const [filter, setFilter] = useState("All orders");
  const rows = [
    ["PO-0182", "East Africa Supplies", "KSh 84,600", "Received"],
    ["PO-0183", "Nairobi Wholesale", "KSh 126,500", "Pending"],
    ["PO-0184", "Coast Trading", "KSh 42,300", "Approved"],
    ["PO-0185", "East Africa Supplies", "KSh 65,800", "Pending"],
  ].filter((r) => filter === "All orders" || r[3] === filter);
  return (
    <>
      <h3 className="erp-title">Purchasing</h3>
      <p className="erp-subtitle">Sample supplier and purchase order records</p>
      <div className="erp-toolbar">
        <span className="status">4 purchase orders</span>
        <select
          aria-label="Filter purchase orders"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {["All orders", "Pending", "Approved", "Received"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="erp-panel p-0">
        <table className="erp-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Supplier</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i}>
                    {i === 3 ? (
                      <span className={`status ${v === "Pending" ? "low" : ""}`}>{v}</span>
                    ) : (
                      v
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="erp-panels mt-4">
        <div className="erp-panel">
          <h4>Receiving workflow</h4>
          <p>Purchase request → Approval → Order → Goods received → Supplier payable</p>
        </div>
        <div className="erp-panel">
          <h4>Supplier status</h4>
          <div className="stock-row">
            3 active suppliers <Check className="size-3 text-success" />
          </div>
          <div className="stock-row">2 orders awaiting approval</div>
        </div>
      </div>
    </>
  );
}
function Production() {
  const [started, setStarted] = useState(false);
  return (
    <>
      <h3 className="erp-title">Production & recipes</h3>
      <p className="erp-subtitle">Work order WO-0042 · Sample bakery operation</p>
      <div className="erp-panels">
        <div className="erp-panel">
          <h4>Recipe / Bill of materials</h4>
          <p className="mb-3">Wholemeal bread · 100 loaves</p>
          <table className="erp-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Required</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Wheat flour", "50 kg"],
                ["Yeast", "1 kg"],
                ["Sugar", "3 kg"],
                ["Cooking oil", "2 L"],
              ].map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  <td>{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="erp-panel">
          <h4>Production status</h4>
          <span className={`status ${started ? "" : "low"}`}>
            {started ? "In progress" : "Ready to start"}
          </span>
          <div className="stock-row">
            Planned output <strong>100 loaves</strong>
          </div>
          <div className="stock-row">
            Batch <strong>B-2026-042</strong>
          </div>
          <div className="stock-row">
            Material cost <strong>KSh 6,850</strong>
          </div>
          <Button className="mt-5 text-[10px]" disabled={started} onClick={() => setStarted(true)}>
            {started ? (
              <>
                <Check /> Production started
              </>
            ) : (
              <>
                <Plus /> Start sample batch
              </>
            )}
          </Button>
          <p className="text-muted-foreground text-[9px] mt-3">Illustrative production workflow</p>
        </div>
      </div>
    </>
  );
}
function Customers() {
  return (
    <>
      <h3 className="erp-title">Customer intelligence</h3>
      <p className="erp-subtitle">Sample records · Explore customer relationships</p>
      <div className="erp-kpis">
        <div className="erp-kpi">
          <span className="kpi-caption">Customer accounts</span>
          <strong className="kpi-value">186</strong>
        </div>
        <div className="erp-kpi">
          <span className="kpi-caption">Active this month</span>
          <strong className="kpi-value">124</strong>
        </div>
        <div className="erp-kpi">
          <span className="kpi-caption">Follow-ups</span>
          <strong className="kpi-value">12</strong>
        </div>
        <div className="erp-kpi">
          <span className="kpi-caption">Sales regions</span>
          <strong className="kpi-value">3</strong>
        </div>
      </div>
      <div className="erp-panels">
        <div
          className="map-preview"
          role="img"
          aria-label="Illustrative customer location map, not a geographic map"
        >
          <MapPin className="map-pin" />
          <MapPin className="map-pin" />
          <MapPin className="map-pin" />
          <span className="map-label">Customer locations · illustrative map</span>
        </div>
        <div className="erp-panel">
          <h4>Customer segments</h4>
          {[
            ["Retail accounts", "86"],
            ["Wholesale accounts", "64"],
            ["Business accounts", "36"],
          ].map(([n, v]) => (
            <div className="stock-row" key={n}>
              <span>{n}</span>
              <strong>{v}</strong>
            </div>
          ))}
          <h4 className="mt-5">Next follow-up</h4>
          <p>Account review · Nairobi region</p>
        </div>
      </div>
    </>
  );
}
export function DesktopPreview({ initialView = "dashboard" }: { initialView?: PreviewView }) {
  const [view, setView] = useState<PreviewView>(initialView);
  return (
    <div className="desktop">
      <aside className="erp-sidebar">
        <Logo />
        <span className="text-[7px] uppercase opacity-50 px-2 mb-2">Workspace</span>
        {previewNav.map((n) => (
          <Button
            key={n.id}
            variant="ghost"
            className={`erp-nav ${view === n.id ? "selected" : ""}`}
            onClick={() => setView(n.id)}
          >
            <n.icon />
            {n.label}
          </Button>
        ))}
        <div className="mt-auto pt-5 text-[8px] opacity-60 px-2">
          ProPoint Inventory ERP
          <br />
          Illustrative workspace
        </div>
      </aside>
      <div className="erp-content">
        <div className="erp-topbar">
          <span className="flex items-center gap-1">
            Nairobi workspace <ChevronDown className="size-3" />
          </span>
          <span className="flex items-center gap-3">
            <span>Product preview</span>
            <Bell className="size-3" />
            <span className="erp-avatar">AK</span>
          </span>
        </div>
        {view === "dashboard" ? (
          <Overview />
        ) : view === "inventory" ? (
          <Inventory />
        ) : view === "sales" ? (
          <Pos />
        ) : view === "purchasing" ? (
          <Purchasing />
        ) : view === "production" ? (
          <Production />
        ) : (
          <Customers />
        )}
      </div>
    </div>
  );
}
export function MobilePreview({
  initialView = "dashboard",
}: {
  initialView?: "dashboard" | "inventory" | "delivery";
}) {
  const [view, setView] = useState(initialView);
  const [query, setQuery] = useState("");
  const [delivered, setDelivered] = useState(false);
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-status">
        <span>9:41</span>
        <span>● ▰</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-primary font-bold text-[10px]">ProPoint ERP</span>
        <span className="erp-avatar">AK</span>
      </div>
      <h4 className="phone-heading">
        {view === "dashboard"
          ? "Good morning, Alex"
          : view === "inventory"
            ? "Inventory lookup"
            : "My deliveries"}
      </h4>
      <p className="erp-subtitle">
        {view === "dashboard"
          ? "Your business, wherever you are."
          : view === "inventory"
            ? "Find stock across your locations."
            : "Nairobi route · Today"}
      </p>
      {view === "dashboard" ? (
        <>
          <Kpis mobile />
          <div className="erp-panel">
            <h4>Sales overview</h4>
            <SalesChart />
          </div>
          <div className="stock-row">
            <span>
              <span className="stock-icon inline-block mr-1">
                <Boxes />
              </span>{" "}
              Low-stock alerts
            </span>
            <span className="status low">2 items</span>
          </div>
        </>
      ) : view === "inventory" ? (
        <>
          <div className="erp-search">
            <Search />
            <Input
              aria-label="Search mobile inventory"
              placeholder="Search stock…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {products
            .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
            .map((p) => (
              <div className="stock-row" key={p.sku}>
                <span>
                  {p.name}
                  <small className="block text-muted-foreground">{p.location}</small>
                </span>
                <span className={`status ${p.status === "Low stock" ? "low" : ""}`}>{p.qty}</span>
              </div>
            ))}
          {!products.some((p) => p.name.toLowerCase().includes(query.toLowerCase())) && (
            <p>No matching stock.</p>
          )}
        </>
      ) : (
        <>
          <div className="erp-panel mt-4">
            <h4>Order SO-0248</h4>
            <p className="font-semibold">Nairobi business account</p>
            <p className="text-muted-foreground my-2">Westlands · 4 items</p>
            <span className={`status ${delivered ? "" : "low"}`}>
              {delivered ? "Delivered" : "Out for delivery"}
            </span>
            <div className="stock-row">
              <span>Order total</span>
              <strong>KSh 8,450</strong>
            </div>
            <Button
              className="w-full text-[9px] h-8 mt-3"
              onClick={() => setDelivered(true)}
              disabled={delivered}
            >
              {delivered ? (
                <>
                  <Check /> Delivery recorded
                </>
              ) : (
                <>
                  Mark delivered <Truck />
                </>
              )}
            </Button>
          </div>
          <div className="erp-panel mt-3">
            <h4>Next delivery</h4>
            <p>Order SO-0249 · Parklands</p>
            <span className="status low">Pending dispatch</span>
          </div>
        </>
      )}
      <div className="phone-bottom">
        {[
          { id: "dashboard", label: "Home", icon: Home },
          { id: "inventory", label: "Stock", icon: Boxes },
          { id: "delivery", label: "Delivery", icon: Truck },
        ].map((n) => (
          <Button
            key={n.id}
            variant="ghost"
            className={view === n.id ? "selected" : ""}
            onClick={() => {
              if (n.id === "dashboard" || n.id === "inventory" || n.id === "delivery")
                setView(n.id);
            }}
          >
            <n.icon />
            {n.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
export function HeroProduct() {
  return (
    <div className="hero-visual">
      <DesktopPreview />
      <MobilePreview />
      <div className="product-label">Inventory ERP · Desktop + mobile · Illustrative interface</div>
    </div>
  );
}
export function DevicePreview() {
  const [device, setDevice] = useState("desktop");
  return (
    <div className="preview-area">
      <div className="segmented" role="group" aria-label="Product device preview">
        <Button
          variant={device === "desktop" ? "default" : "ghost"}
          aria-pressed={device === "desktop"}
          onClick={() => setDevice("desktop")}
        >
          <Monitor /> Desktop
        </Button>
        <Button
          variant={device === "mobile" ? "default" : "ghost"}
          aria-pressed={device === "mobile"}
          onClick={() => setDevice("mobile")}
        >
          <Smartphone /> Mobile
        </Button>
      </div>
      {device === "desktop" ? (
        <>
          <p className="mobile-scroll-note">
            Scroll the product preview horizontally to see the full workspace.
          </p>
          <div className="preview-window">
            <DesktopPreview />
          </div>
        </>
      ) : (
        <div className="preview-phones">
          <MobilePreview />
          <MobilePreview initialView="inventory" />
          <MobilePreview initialView="delivery" />
        </div>
      )}
      <p className="product-label">Product preview · Sample data, not customer results</p>
    </div>
  );
}
