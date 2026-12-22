import Link from "next/link";
import { Check } from "lucide-react";

export type Step = {
  n: 1 | 2 | 3 | 4;
  label: string;
  href: string;
};

export const STEPS: Step[] = [
  { n: 1, label: "Account", href: "/list-business/" },
  { n: 2, label: "Profile", href: "/list-business/profile/" },
  { n: 3, label: "Checkout", href: "/list-business/checkout/" },
  { n: 4, label: "Done", href: "/list-business/confirmation/" },
];

export function SignupProgress({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <nav aria-label="Signup progress" className="signup-progress">
      <ol>
        {STEPS.map((step) => (
          <li key={step.n}>
            <Link href={step.href} aria-current={step.n === current ? "step" : undefined}>
              <span className={`signup-step-number${step.n < current ? " is-done" : ""}`}>
                {step.n < current ? <Check size={17} aria-hidden="true" /> : step.n}
              </span>
              {step.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
