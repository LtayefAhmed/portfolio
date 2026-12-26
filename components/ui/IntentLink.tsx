"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

// A link that fetches its page when the visitor shows intent (pointer over it, focus, or the start
// of a touch) instead of whenever it scrolls into view: on a slow phone, scrolling past six cards
// would otherwise fetch and parse six pages while the visitor is using this one.
export function IntentLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const warm = () => router.prefetch(href);
  return <Link href={href} prefetch={false} onPointerEnter={warm} onFocus={warm} onTouchStart={warm} {...props} />;
}
