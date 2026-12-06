import { Head } from "@inertiajs/react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { PrivacyPolicyBody } from "@/components/site/PrivacyPolicyBody";
import { defaultPrivacyContent, type PrivacyPolicyContent } from "@/lib/privacyPolicyDefaults";

interface Props {
  pageContent?: PrivacyPolicyContent;
}

export default function PrivacyPolicy({ pageContent }: Props) {
  const heroHeading =
    pageContent?.heroHeading || defaultPrivacyContent.heroHeading || "Privacy Policy";
  const heroDescription =
    pageContent?.heroDescription ||
    defaultPrivacyContent.heroDescription ||
    "Last updated: February 11, 2025";
  const metaDescription =
    pageContent?.metaDescription ||
    defaultPrivacyContent.metaDescription ||
    "Privacy Policy of Amar School School Management System. Read how we collect, protect, and handle your data.";
  const bodyHtml =
    pageContent?.bodyHtml && pageContent.bodyHtml.trim().length > 0
      ? pageContent.bodyHtml
      : defaultPrivacyContent.bodyHtml || "";

  const pageTitle = `${heroHeading} — Amar School`;

  return (
    <SiteLayout>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
      </Head>

      <PageHero title={heroHeading} breadcrumb={heroHeading} subtitle={heroDescription} />

      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl bg-white p-8 md:p-12 shadow-md border border-slate-200/80">
            <PrivacyPolicyBody content={bodyHtml} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
