import { SignupProgress } from "@/components/layout/SignupProgress";
import { Confirmation } from "./Confirmation";

export const metadata = {
  title: "You’re in — Only For Seniors",
  description: "Check the current status of your Only For Seniors subscription.",
};

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen bg-page">
      <SignupProgress current={4} />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <Confirmation />
      </div>
    </div>
  );
}
