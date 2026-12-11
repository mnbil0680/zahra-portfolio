import { LoadingMark } from "@/components/ui/LoadingMark";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";

export default async function Loading() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <div
      className="fade-in-delayed grid min-h-[60svh] place-items-center"
      role="status"
      aria-live="polite"
    >
      <LoadingMark />
      <span className="sr-only">{dict.chrome.loading}</span>
    </div>
  );
}
