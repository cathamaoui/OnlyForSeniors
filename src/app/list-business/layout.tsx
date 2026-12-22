import type { ReactNode } from "react";

export default function BusinessToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="business-preview-note">
        <div className="page-shell">
          <strong>Business accounts.</strong> Confirm your email, create a profile and submit listings for review. Payments use hosted checkout.
        </div>
      </div>
      {children}
    </>
  );
}
