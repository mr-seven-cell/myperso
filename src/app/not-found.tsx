import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex flex-1 items-center pt-24">
        <div className="container-tight py-24 text-center">
          <p className="text-sm font-medium text-accent">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Page not found
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            The page you&apos;re looking for doesn&apos;t exist — but plenty of other things do.
          </p>
          <div className="mt-8">
            <Button href="/" variant="primary">
              Back to homepage
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
