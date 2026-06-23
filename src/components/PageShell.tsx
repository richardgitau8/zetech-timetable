import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
  aside?: ReactNode;
};

export default function PageShell({ title, subtitle, children, aside }: Props) {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="reveal-up grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{subtitle}</p>
        </div>
        {aside}
      </div>
      <div className="mt-8">{children}</div>
    </main>
  );
}
