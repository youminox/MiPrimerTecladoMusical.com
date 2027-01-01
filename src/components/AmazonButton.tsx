"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonButton({
  spec,
  label = "Ver precio en Amazon",
  className = "",
  hrefOverride,
  regionOverride,
}: {
  spec: AmazonLinkSpec;
  label?: string;
  className?: string;
  /** Optional direct ES detail_page_url from Creators API (only used when region === "ES") */
  hrefOverride?: string | null;
  /** Optional controlled region passed from parent */
  regionOverride?: AmazonStoreRegion;
}) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    if (regionOverride) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const ev = e as CustomEvent<AmazonStoreRegion>;
      if (ev.detail === "ES" || ev.detail === "US") setDetectedRegion(ev.detail);
    };
    window.addEventListener("mptm-region-change", onRegion);
    return () => window.removeEventListener("mptm-region-change", onRegion);
  }, [regionOverride]);

  const region = regionOverride || detectedRegion;
  const href =
    region === "ES" && hrefOverride && /^https?:\/\/[^/]*amazon\.es\//i.test(hrefOverride)
      ? hrefOverride
      : buildAmazonUrl(spec, region);
  const storeTag = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`btn-sm ${className}`}
    >
      <span>{label}</span>
      <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px] font-bold">
        {storeTag}
      </span>
    </a>
  );
}
