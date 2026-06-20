"use client";

import { usePathname } from "next/navigation";

// Decides whether to show the site chrome (header/footer/chat) around a page.
// The Sanity Studio at /studio renders full-screen WITHOUT the site chrome.
// Server components are passed in as props, so they stay server-rendered.
export default function SiteChrome({
  header,
  backButton,
  footer,
  chat,
  children,
}: {
  header: React.ReactNode;
  backButton: React.ReactNode;
  footer: React.ReactNode;
  chat: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      {backButton}
      <main className="flex-1">{children}</main>
      {footer}
      {chat}
    </>
  );
}

