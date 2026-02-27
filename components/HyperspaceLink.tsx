"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { useHyperspace } from "./HyperspaceContext";

const JUMP_DURATION_MS = 1400;

function isInternalHref(href: string): boolean {
  if (typeof href !== "string") return false;
  return href.startsWith("/") && !href.startsWith("//");
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export function HyperspaceLink({ href, children, onClick, ...rest }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { setPhase, setJumpFromPath } = useHyperspace();

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!isInternalHref(href)) {
      onClick?.(e);
      return;
    }
    e.preventDefault();
    setJumpFromPath(pathname);
    setPhase("jump");
    setTimeout(() => {
      router.push(href);
    }, JUMP_DURATION_MS);
    onClick?.(e);
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
