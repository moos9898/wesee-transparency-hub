import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

const SITE_URL = "https://wesee-transparency-hub.vercel.app";
const SHARE_TEXT =
  "WeSee scores major companies 0–100 on how much they give back to America — every number traces to its source.";

export function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : `${SITE_URL}/`;
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedText = encodeURIComponent(SHARE_TEXT);

  const links = [
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function nativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "WeSee", text: SHARE_TEXT, url: pageUrl });
      } catch {
        // User cancelled the share sheet.
      }
    } else {
      await copyLink();
    }
  }

  const buttonClass =
    "inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-foreground/80 transition hover:text-foreground";

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" onClick={nativeShare} className={buttonClass}>
        <Share2 className="h-4 w-4" /> Share
      </button>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          {l.label.replace("Share on ", "")}
        </a>
      ))}
      <button type="button" onClick={copyLink} className={buttonClass}>
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
