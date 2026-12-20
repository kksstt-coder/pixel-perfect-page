import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bitcoin, Check, ChevronLeft, ChevronRight, Headset } from "lucide-react";

import walletAsset from "@/assets/wallet.png.asset.json";
import bankAsset from "@/assets/bank.png.asset.json";
import frameAsset from "@/assets/frame.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Withdrawal — Choose Withdrawal Method" },
      {
        name: "description",
        content: "Select how you want to withdraw your funds: bank account or crypto wallet.",
      },
      { property: "og:title", content: "Withdrawal — Choose Withdrawal Method" },
      {
        property: "og:description",
        content: "Select how you want to withdraw your funds: bank account or crypto wallet.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Method = "banking" | "crypto";

const GOLD = "#f2c744";

function Index() {
  const [method, setMethod] = useState<Method>("banking");

  return (
    <div className="flex min-h-dvh justify-center bg-[#02061c]">
      <main className="relative flex min-h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-[#050a2a] text-white">
        <img
          src={frameAsset.url}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-fill"
        />

        <div className="relative flex flex-1 flex-col px-[18px] pb-28">
          <header className="grid grid-cols-[40px_minmax(0,1fr)_40px] items-center pt-3">
            <button
              type="button"
              aria-label="Back"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d1440]"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
            </button>
            <h1 className="truncate text-center text-[25px] font-bold leading-none">Withdrawal</h1>
            <button
              type="button"
              aria-label="Support"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d1440]"
            >
              <Headset className="h-[22px] w-[22px]" strokeWidth={2} />
            </button>
          </header>

          <img
            src={walletAsset.url}
            alt="Wallet with a gold coin"
            width={1536}
            height={1024}
            className="mx-auto mt-3 h-auto w-[68%]"
          />

          <h2 className="mt-4 text-center text-[21px] font-semibold leading-tight">
            Choose Withdrawal Method
          </h2>
          <p className="mt-2 text-center text-[14px] text-[#a9b1d9]">
            Select how you want to withdraw your funds
          </p>

          <div role="radiogroup" aria-label="Withdrawal method" className="mt-5 flex flex-col gap-4">
            <MethodCard
              selected={method === "banking"}
              onSelect={() => setMethod("banking")}
              title="Banking"
              subtitle="Withdraw to your bank account"
              icon={
                <img
                  src={bankAsset.url}
                  alt=""
                  width={1536}
                  height={1024}
                  className="h-auto w-[68px] max-w-none"
                />
              }
            />
            <MethodCard
              selected={method === "crypto"}
              onSelect={() => setMethod("crypto")}
              title="Crypto"
              subtitle="Withdraw to your crypto wallet"
              icon={
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f7931a]">
                  <Bitcoin className="h-8 w-8 text-white" strokeWidth={2.5} />
                </span>
              }
            />
          </div>

          {method === "banking" ? (
            <Link to="/banking" className="mt-10 flex h-[52px] w-full items-center justify-center gap-3 rounded-full text-[19px] font-semibold text-[#0b0f2e]" style={{ backgroundColor: GOLD }}>
              Continue
              <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
            </Link>
          ) : (
            <button type="button" className="mt-10 flex h-[52px] w-full items-center justify-center gap-3 rounded-full text-[19px] font-semibold text-[#0b0f2e]" style={{ backgroundColor: GOLD }}>
              Continue
              <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

function MethodCard({
  selected,
  onSelect,
  title,
  subtitle,
  icon,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className="grid h-[84px] w-full grid-cols-[60px_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-[1.5px] bg-[#0a1036] px-4 text-left"
      style={{ borderColor: selected ? GOLD : "rgba(255,255,255,0.18)" }}
    >
      <span className="flex h-14 w-[60px] items-center justify-center">{icon}</span>
      <span className="min-w-0">
        <span className="block truncate text-[20px] font-semibold leading-tight">{title}</span>
        <span className="mt-1 block truncate text-[13px] text-[#a9b1d9]">{subtitle}</span>
      </span>
      {selected ? (
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: GOLD }}
        >
          <Check className="h-4 w-4 text-[#0b0f2e]" strokeWidth={3.5} />
        </span>
      ) : (
        <span className="h-7 w-7 shrink-0 rounded-full border-2 border-[#8088b8]" />
      )}
    </button>
  );
}
