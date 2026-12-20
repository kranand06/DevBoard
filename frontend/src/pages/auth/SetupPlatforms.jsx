import React, { useContext, useState } from "react";
import {
  ArrowRight,
  Award,
  Code2,
  GitBranch,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import BentoCard from "../../Components/BentoCard";
import FormInput from "../../Components/FormInput";
import { DevContext } from "../../context/DevContext";

const PLATFORM_FIELDS = [
  {
    key: "githubHandle",
    label: "GitHub",
    placeholder: "GitHub username",
    icon: GitBranch,
  },
  {
    key: "leetcodeHandle",
    label: "LeetCode",
    placeholder: "LeetCode username",
    icon: Code2,
  },
  {
    key: "codechefHandle",
    label: "CodeChef",
    placeholder: "CodeChef handle",
    icon: Award,
  },
  {
    key: "codeforcesHandle",
    label: "Codeforces",
    placeholder: "Codeforces handle",
    icon: TrendingUp,
  },
];

export default function SetupPlatforms() {
  const { updatePlatform } = useContext(DevContext);
  const nav = useNavigate();

  const [form, setForm] = useState({
    githubHandle: "",
    leetcodeHandle: "",
    codechefHandle: "",
    codeforcesHandle: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = Object.fromEntries(
      Object.entries(form)
        .map(([key, value]) => [key, value.trim()])
        .filter(([, value]) => value.length > 0)
    );

    if (Object.keys(payload).length === 0) {
      toast("Add at least one handle or skip for now.");
      return;
    }

    setSubmitting(true);
    try {
      const ok = await updatePlatform(payload);
      if (ok) {
        nav("/dashboard", { replace: true });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = () => {
    nav("/dashboard", { replace: true });
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <BentoCard
      className="relative min-h-screen flex flex-col items-center justify-center rounded-none border-0 px-4 py-8 sm:py-12"
      style={{ backgroundColor: "#0b1326" }}
    >
      {/* Radial ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(128,131,255,0.20) 0%, transparent 70%)",
        }}
      />

      <div
        onMouseMove={handleMouseMove}
        className="relative z-10 w-full max-w-[440px] rounded-xl border border-[#464554]
                   glow-card spotlight-hover"
        style={{ backgroundColor: "#222a3d" }}
      >
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col items-center gap-3 mb-7">
            <div
              className="flex items-center justify-center w-12 h-12 rounded-xl"
              style={{ backgroundColor: "rgba(192,193,255,0.12)" }}
            >
              <Terminal size={22} style={{ color: "#c0c1ff" }} />
            </div>

            <div className="text-center">
              <span
                className="inline-block text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full border border-[#4edea3]/30 bg-[#4edea3]/10 text-[#4edea3] mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Step 2 of 2 • Optional
              </span>
              <h1
                className="text-2xl font-bold"
                style={{
                  color: "#dae2fd",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Connect your platforms
              </h1>
              <p className="text-xs mt-1" style={{ color: "#c7c4d7" }}>
                Add the coding profiles you want DevBoard to track. You can also edit these anytime in Profile Settings.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 tab-content-enter">
            {PLATFORM_FIELDS.map(({ key, label, placeholder, icon }) => (
              <div key={key}>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#c7c4d7] mb-1.5 font-['JetBrains_Mono']">
                  {label}
                </label>
                <FormInput
                  icon={icon}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              </div>
            ))}

            <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-3">
              <button
                type="button"
                onClick={handleSkip}
                disabled={submitting}
                className="flex-1 py-2.5 px-4 rounded-lg border border-[#464554] text-sm font-medium
                           text-[#c7c4d7] hover:bg-[#131b2e] hover:text-[#dae2fd] transition-colors
                           disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Skip for now
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
                           font-semibold text-sm transition-all duration-200
                           disabled:opacity-60 disabled:cursor-not-allowed
                           hover:brightness-110 active:scale-[0.98]"
                style={{ backgroundColor: "#c0c1ff", color: "#0b1326" }}
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#0b1326]/40 border-t-[#0b1326] rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    Save & Continue
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </BentoCard>
  );
}
