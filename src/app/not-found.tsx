import type { Metadata } from "next";
import { Button, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="flex min-h-[55vh] flex-col items-start justify-center py-20">
      <p className="font-serif text-6xl text-teal">404</p>
      <h1 className="mt-4 text-3xl font-medium sm:text-4xl">We could not find that page.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">It may have moved. These are good places to start.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/" arrow>Back to home</Button>
        <Button href="/insights" variant="outline">Read our insights</Button>
      </div>
    </Container>
  );
}
