import { LinkButton } from "@/components/Button";

export default function NotFound() {
  return (
    <main className="container-page section-space">
      <h1 className="text-section">This page sits too deep</h1>
      <p className="mt-5 max-w-[500px] text-soft">
        We couldn&apos;t find it. The homepage has everything on Underglow.
      </p>
      <LinkButton href="/" className="mt-8">
        Back to the homepage
      </LinkButton>
    </main>
  );
}
