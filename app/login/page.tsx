import type { Metadata } from "next";
import { GoogleAuthCard } from "@/components/GoogleAuthCard";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Log In",
  robots: {
    index: false,
    follow: false,
  },
};

type LoginPageProps = {
  searchParams: Promise<{
    message?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { message } = await searchParams;

  return (
    <PageShell>
      <GoogleAuthCard message={message} />
    </PageShell>
  );
}
