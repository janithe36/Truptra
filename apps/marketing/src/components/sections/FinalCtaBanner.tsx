import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { Button } from "@/components/ui/Button";

export interface FinalCtaBannerProps {
  headline?: string;
  subtext?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function FinalCtaBanner({
  headline = "Want to see this running on your own menu?",
  subtext = "Book a focused 15-minute walkthrough with the founders—or send a photo of your printed menu on WhatsApp and we'll walk you through a sample floor setup. No hard pitch.",
  primaryLabel = "Book a 15-Min Walkthrough",
  primaryHref = "/contact?intent=demo",
}: FinalCtaBannerProps) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section className="mx-auto w-full max-w-[1152px] px-4 py-12 md:px-6 lg:px-8 lg:py-16">
      <div className="rounded-[24px] bg-[#16181D] border border-[#2A2D35] px-6 py-10 text-center text-[#F5F5F7] sm:px-10 sm:py-14">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#E8632B]">
          Early-Access Pilot · No Hard Pitch
        </p>
        <h2 className="mx-auto mt-3 max-w-[24ch] font-heading text-[26px] font-bold leading-[32px] tracking-[-0.02em] sm:text-[36px] sm:leading-[44px]">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-[15px] leading-[24px] text-[#A1A6B3] sm:text-[16px] sm:leading-[25px]">
          {subtext}
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
            <Link href={primaryHref}>
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Button>
          {whatsappUrl ? (
            <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
          ) : (
            <Button asChild variant="dark-outline" size="lg" className="w-full sm:w-auto">
              <Link href="/contact?channel=whatsapp">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
