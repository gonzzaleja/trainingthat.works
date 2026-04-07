import Link from "next/link";

export const metadata = {
  title: "Resources | trainingthat.works",
  description: "Resources for instructional designers. Coming soon.",
};

export default function ResourcesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-[family-name:var(--font-lora)] text-4xl sm:text-5xl font-semibold text-[#2A2825] leading-tight mb-6">
        Resources
      </h1>
      <p className="text-[1.0625rem] leading-relaxed text-[#6B6762] mb-10">
        This page is coming soon. Check back later.
      </p>
      <Link
        href="/"
        className="text-sm text-[#2A2825] underline underline-offset-4 hover:text-[#6B6762] transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
