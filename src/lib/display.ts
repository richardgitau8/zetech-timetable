export function titleCaseName(value: string | undefined) {
  if (!value) return "";
  return value
    .toLowerCase()
    .split(" ")
    .map((part) => {
      if (!part) return part;
      if (["dr.", "mr.", "mrs.", "ms.", "prof."].includes(part)) return part.replace(/^./, (char) => char.toUpperCase());
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");
}

export function compactCount(value: number) {
  return new Intl.NumberFormat("en", { notation: value > 999 ? "compact" : "standard" }).format(value);
}
