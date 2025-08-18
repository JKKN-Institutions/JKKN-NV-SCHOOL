import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team - NV School",
  description: "Meet our dedicated team of educators, administrators, and support staff committed to nurturing excellence in education at NV School.",
  keywords: "staff, faculty, teachers, administration, leadership, team, NV School",
};

export default function OurTeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
