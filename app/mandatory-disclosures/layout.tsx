import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mandatory Disclosures - JKKN N.V. School",
  description: "Comprehensive mandatory disclosures and compliance information for JKKN N.V. School including academic, infrastructure, financial, and safety details.",
  keywords: "mandatory disclosures, school compliance, CBSE requirements, school information, academic details, infrastructure, safety certificates",
};

export default function MandatoryDisclosuresLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
