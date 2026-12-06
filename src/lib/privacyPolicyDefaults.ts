import defaultPrivacyJson from "../../resources/data/privacy_policy_default.json";

export interface PrivacyPolicyContent {
  heroHeading?: string;
  heroDescription?: string;
  metaDescription?: string;
  bodyHtml?: string;
}

const typedDefault = defaultPrivacyJson as PrivacyPolicyContent;

export const defaultPrivacyContent: PrivacyPolicyContent = {
  heroHeading: typedDefault.heroHeading ?? "Privacy Policy",
  heroDescription: typedDefault.heroDescription ?? "Last updated: February 11, 2025",
  metaDescription:
    typedDefault.metaDescription ??
    "Privacy Policy of Amar School School Management System. Read how we collect, protect, and handle your data.",
  bodyHtml: typedDefault.bodyHtml ?? "",
};
