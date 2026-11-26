import Link from "next/link";
import { CONTACT } from "@/lib/contact";

function Accordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group bg-white/[0.03] border border-white/10 rounded-2xl">
      <summary className="cursor-pointer list-none flex items-center justify-between p-5">
        <span className="font-display text-2xl text-sand">{title}</span>
        <span className="text-terracotta text-xs uppercase tracking-widest group-open:hidden">
          Read
        </span>
        <span className="text-terracotta text-xs uppercase tracking-widest hidden group-open:inline">
          Close
        </span>
      </summary>
      <div className="px-5 pb-6 space-y-5 text-sm text-sand/60 leading-relaxed">
        {children}
      </div>
    </details>
  );
}

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <h3 className="text-sand text-sm font-medium">{heading}</h3>
      {children}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="px-6 py-16 border-t border-sand/10">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 text-center md:text-left">
          <div className="space-y-3">
            <p className="font-display text-3xl text-sand">
              Buhle <span className="text-terracotta">Bakho</span>
            </p>
            <p className="text-xs uppercase tracking-widest text-sand/40">
              Your beauty · Your crown · Your rules
            </p>
            <div className="text-sm text-sand/60 space-y-1 pt-2">
              <p>
                <a
                  href={`tel:${CONTACT.phoneHref}`}
                  className="hover:text-terracotta transition"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-terracotta transition break-all"
                >
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-sand/60">
            <Link href="/contact" className="hover:text-terracotta transition">
              Contact
            </Link>
            <a
              href="https://www.instagram.com/kiara.lukhele_"
              target="_blank"
              rel="noreferrer"
              className="hover:text-terracotta transition"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@kiaramabuza"
              target="_blank"
              rel="noreferrer"
              className="hover:text-terracotta transition"
            >
              TikTok
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hover:text-terracotta transition"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="space-y-4">
          <Accordion title="Privacy Policy">
            <p className="text-sand/40 text-xs">Last updated: November 2026</p>

            <Section heading="Who we are">
              <p>
                {CONTACT.businessName} is a sole proprietorship owned and
                operated by Thato Lebona, based in South Africa. We are the
                responsible party for your personal information under the
                Protection of Personal Information Act (POPIA).
              </p>
            </Section>

            <Section heading="What we collect">
              <p>
                When you place an order we collect your name, WhatsApp number,
                SMS number (for courier tracking), delivery address and the
                items you ordered. If you ask to be notified when an item is
                back in stock, we collect your phone number for that purpose.
              </p>
            </Section>

            <Section heading="Why we use it">
              <p>
                We use your information to process and deliver your order,
                contact you about it, and let you know when a sold-out item is
                available again. We do not sell your information.
              </p>
            </Section>

            <Section heading="Who we share it with">
              <p>
                We share only what is needed with the people who help us serve
                you: our courier, The Courier Guy, receives your name, address
                and phone number to deliver your order. Payments are handled by
                Peach Payments on its own secure payment page, so we never see
                or store your card details. Our website hosting and database
                providers also process the information on our behalf.
              </p>
            </Section>

            <Section heading="Cookies and browser storage">
              <p>
                Your shopping bag is saved in your own browser so it is still
                there when you come back. Videos from TikTok that you choose to
                play are provided by TikTok and may set their own cookies.
              </p>
            </Section>

            <Section heading="How long we keep it">
              <p>
                We keep order information for as long as we need it to deliver
                your order, handle returns and meet our legal and accounting
                obligations.
              </p>
            </Section>

            <Section heading="Your rights">
              <p>
                You may ask us to show you the information we hold about you,
                correct it, or delete it where we are allowed to. Contact us
                using the details above. If you are unhappy with how we handle
                your information, you may complain to the Information Regulator
                of South Africa.
              </p>
            </Section>
          </Accordion>

          <Accordion title="Terms &amp; Conditions">
            <p className="text-sand/40 text-xs">Last updated: November 2026</p>

            <Section heading="About these terms">
              <p>
                By ordering from {CONTACT.businessName} you agree to these
                terms. {CONTACT.businessName} is a sole proprietorship owned and
                operated by Thato Lebona.
              </p>
            </Section>

            <Section heading="Prices and payment">
              <p>
                All prices are in South African rand (ZAR). Online payments are
                processed securely by Peach Payments. Your order is confirmed
                once payment has been received.
              </p>
            </Section>

            <Section heading="Processing and delivery">
              <p>
                Paid orders are processed the next business day. We deliver
                nationwide to your door via The Courier Guy for a flat fee of
                R100. Delivery usually takes 2-3 days, and you will receive an
                SMS with your tracking details.
              </p>
            </Section>

            <Section heading="Made-to-order human hair">
              <p>
                100% Human Hair wigs are made to order with a lead time of 3-4
                days, and only a limited number are available in each 10-day
                period.
              </p>
            </Section>

            <Section heading="Returns and faulty items">
              <p>
                For hygiene reasons, wigs cannot be returned once they have
                been shipped. If an item is faulty, we will replace it when you
                contact us within 14 days of delivery. Message us on WhatsApp
                to arrange this.
              </p>
            </Section>

            <Section heading="Your consumer rights">
              <p>
                Nothing in these terms limits your rights under the Consumer
                Protection Act.
              </p>
            </Section>

            <Section heading="Contact">
              <p>
                Questions about these terms? Call {CONTACT.phoneDisplay} or
                email {CONTACT.email}.
              </p>
            </Section>
          </Accordion>
        </div>

        <div className="pt-8 border-t border-sand/10 space-y-2 text-center">
          <p className="text-xs text-sand/50 leading-relaxed max-w-xl mx-auto">
            {CONTACT.businessName} is a sole proprietorship owned and operated
            by Thato Lebona. Kiara Mabuza is the face and brand partner of{" "}
            {CONTACT.businessName}.
          </p>
          <p className="text-xs text-sand/40">
            © {new Date().getFullYear()} {CONTACT.businessName}
          </p>
        </div>
      </div>
    </footer>
  );
}