import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Truck,
  Shield,
  RefreshCw,
  Home,
} from "lucide-react";
import { SiteNav } from "@/components/navigation/SiteNav";
import { CONTACT } from "@/lib/contact";

export const metadata = {
  title: "Contact | Buhle Bakho",
  description:
    "Get in touch with Buhle Bakho by phone, WhatsApp or email. Delivery and returns information.",
};

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phoneHref}`,
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsappDisplay,
    href: CONTACT.whatsappHref,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
  },
];

const INFO_ITEMS = [
  {
    icon: Clock,
    title: "Next-day processing",
    desc: "Paid orders are processed the next business day.",
  },
  {
    icon: Truck,
    title: "2-3 day delivery",
    desc: "Door delivery via The Courier Guy. R100 flat rate nationwide. You'll get an SMS with tracking.",
  },
  {
    icon: Shield,
    title: "Quality-checked",
    desc: "Every wig is inspected before it leaves us.",
  },
  {
    icon: RefreshCw,
    title: "Returns",
    desc: "Due to hygiene reasons, wigs can't be returned once shipped. Faulty items are replaced within 14 days of delivery — just WhatsApp us.",
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen px-6 pt-32 pb-28 lg:pt-40">
        <div className="max-w-2xl mx-auto space-y-14">
          <div className="hidden lg:flex flex-wrap gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-sand/20 text-sand/70 hover:border-sand/40 transition"
            >
              <Home size={12} /> Home
            </Link>
          </div>

          <header className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-terracotta">
              Contact
            </p>
            <h1 className="font-display text-5xl md:text-6xl text-sand leading-tight">
              Get in touch
            </h1>
            <p className="text-sand/60 leading-relaxed">
              Questions about an order, a wig or delivery? Reach{" "}
              {CONTACT.businessName} using any of the details below.
            </p>
          </header>

          <div className="space-y-4">
            {CONTACT_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-terracotta/40 transition"
                >
                  <Icon size={20} className="text-terracotta shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest text-sand/50">
                      {item.label}
                    </p>
                    <p className="text-sand break-words">{item.value}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <section className="space-y-4">
            <details className="group bg-white/[0.03] border border-white/10 rounded-2xl">
              <summary className="cursor-pointer list-none flex items-center justify-between p-5">
                <span className="font-display text-2xl text-sand">
                  Delivery &amp; Returns
                </span>
                <span className="text-terracotta text-sm uppercase tracking-widest group-open:hidden">
                  Show
                </span>
                <span className="text-terracotta text-sm uppercase tracking-widest hidden group-open:inline">
                  Hide
                </span>
              </summary>
              <div className="px-5 pb-5 space-y-3">
                {INFO_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 bg-white/[0.02] border border-white/5 rounded-xl p-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-terracotta/15 border border-terracotta/30 flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-terracotta" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sand text-sm font-medium">
                          {item.title}
                        </p>
                        <p className="text-xs text-sand/60 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </details>
          </section>

          <section className="space-y-3 pt-8 border-t border-sand/10">
            <h2 className="font-display text-2xl text-sand">
              About the business
            </h2>
            <p className="text-sand/60 leading-relaxed text-sm">
              {CONTACT.businessName} is a sole proprietorship owned and
              operated by Thato Lebona. Kiara Mabuza is the face and brand
              partner of {CONTACT.businessName}.
            </p>
            <p className="text-sand/40 text-xs">
              <Link href="/shop" className="hover:text-terracotta transition">
                Back to shop
              </Link>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}