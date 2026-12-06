interface PrivacyPolicyBodyProps {
  content: string;
}

const HTML_TAG_PATTERN = /<[a-z][\s\S]*>/i;

function sanitizeHtml(html: string): string {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

export function PrivacyPolicyBody({ content }: PrivacyPolicyBodyProps) {
  const trimmed = content.trim();

  if (!trimmed) {
    return (
      <p className="text-sm text-muted-foreground italic">No privacy policy content added yet.</p>
    );
  }

  if (HTML_TAG_PATTERN.test(trimmed)) {
    return (
      <div
        className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base [&_h2]:text-xl [&_h2]:md:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mb-4 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-800 [&_h3]:mt-6 [&_h3]:mb-2 [&_h4]:font-bold [&_h4]:text-slate-800 [&_h4]:mt-4 [&_h4]:mb-1 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2.5 [&_ul]:text-slate-600 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2.5 [&_ol]:text-slate-600 [&_ol]:mb-4 [&_a]:text-[#0B63E5] [&_a]:underline [&_strong]:text-slate-800"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(trimmed) }}
      />
    );
  }

  return (
    <div className="whitespace-pre-line text-slate-700 leading-relaxed text-sm md:text-base">
      {trimmed}
    </div>
  );
}
