import { SearchX } from "lucide-react";

type Props = {
  title?: string;
  message?: string;
};

export default function EmptyState({
  title = "No class found.",
  message = "Try searching by unit name, lecturer, room, or class group."
}: Props) {
  return (
    <div className="glass-card grid place-items-center rounded-3xl px-6 py-12 text-center">
      <SearchX className="text-zetech" size={34} />
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{message}</p>
    </div>
  );
}
