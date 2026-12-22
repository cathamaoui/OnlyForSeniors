import { SignupProgress } from "@/components/layout/SignupProgress";
import { SignupForm } from "./SignupForm";

export const metadata = {
  title: "Create your account — Only For Seniors",
  description:
    "Set up your Only For Seniors business account. Listings from $10/month, plus applicable taxes and selected additional placements.",
};

export default function ListBusinessPage() {
  return (
    <div className="min-h-screen bg-page">
      <SignupProgress current={1} />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="mb-6">
          <p className="text-base font-semibold text-slate-600 mb-2">
            Step 1 of 4
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-medium text-slate-900">
            Create your business account
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            This takes about 60 seconds. You can save and come back any time.
          </p>
        </div>

        <SignupForm />

        <p className="mt-6 text-base text-slate-600">
          Already have an account?{" "}
          <a
            href="/list-business/login/"
            className="font-semibold text-brand underline hover:text-brand-800"
          >
            Sign in
          </a>.
        </p>
      </div>
    </div>
  );
}
