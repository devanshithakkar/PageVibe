import { Info } from "lucide-react";

type PreviewNoticeProps = {
  title: string;
  description: string;
};

export function PreviewNotice({ title, description }: PreviewNoticeProps) {
  return (
    <aside
      aria-label={title}
      className="flex gap-3 rounded-md border border-violet/40 bg-violet/10 px-4 py-3"
    >
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-violet" />
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
      </div>
    </aside>
  );
}
