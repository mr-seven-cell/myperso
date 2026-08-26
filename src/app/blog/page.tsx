import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, tutorials and notes.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Blog"
          title="Writing & thoughts."
          description="Thoughts, tutorials and notes on development and design."
        />
        <section className="py-16 sm:py-24">
          <div className="container-tight text-center">
            <p className="text-sm text-muted">First article is in the works. Check back soon.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
