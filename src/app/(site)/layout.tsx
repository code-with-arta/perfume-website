import { SiteHeader } from "@/components/site/SiteHeader";
import { Footer } from "@/components/site/Footer";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader solid />
      <main className="min-h-[60vh] pt-16 md:pt-[68px]">{children}</main>
      <Footer />
    </>
  );
}
