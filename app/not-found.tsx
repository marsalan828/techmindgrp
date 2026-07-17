import { GridBackground, Glow } from "@/components/common/grid-background";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <GridBackground />
      <Glow className="left-1/2 top-1/3 h-72 w-[36rem] -translate-x-1/2" />
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 text-center">
        <span className="font-display text-7xl font-bold text-gradient sm:text-8xl">
          404
        </span>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Page not found</h1>
        <p className="mt-3 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
