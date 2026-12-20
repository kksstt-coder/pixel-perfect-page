import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Calculator,
  ChevronLeft,
  CircleDollarSign,
  CreditCard,
  Grid3x3,
  Headset,
  Info,
  Landmark,
  Send,
  ShieldCheck,
  User,
  Wallet,
} from "lucide-react";

import bankAsset from "@/assets/bank.png.asset.json";
import frameAsset from "@/assets/frame.png.asset.json";

export const Route = createFileRoute("/banking")({
  head: () => ({
    meta: [
      { title: "Banking Withdrawal" },
      {
        name: "description",
        content: "Enter your bank details and amount to withdraw funds to your bank account.",
      },
      { property: "og:title", content: "Banking Withdrawal" },
      {
        property: "og:description",
        content: "Enter your bank details and amount to withdraw funds to your bank account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BankingWithdrawal,
});

const GOLD = "#f2c744";
const BALANCE = 1250000;
const FEE = 2000;

const formatMmk = (value: number) => value.toLocaleString("en-US");

function BankingWithdrawal() {
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [amount, setAmount] = useState("");

  const amountValue = amount === "" ? 0 : Number(amount);
  const receive = Math.max(0, amountValue - FEE);

  return (
    <div className="flex min-h-dvh justify-center bg-[#02061c]">
      <main className="relative flex min-h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-[#050a2a] text-white">
        <img
          src={frameAsset.url}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-fill"
        />

        <div className="relative flex flex-1 flex-col px-[14px] pb-10">
          <header className="grid grid-cols-[40px_minmax(0,1fr)_40px] items-center px-1 pt-3">
            <Link
              to="/"
              aria-label="Back"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d1440]"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
            </Link>
            <h1 className="truncate text-center text-[18px] font-semibold leading-none">
              Banking Withdrawal
            </h1>
            <button
              type="button"
              aria-label="Support"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d1440]"
            >
              <Headset className="h-[22px] w-[22px]" strokeWidth={2} />
            </button>
          </header>

          {/* Balance */}
          <section className="mt-3 grid h-[82px] grid-cols-[auto_1px_minmax(0,1fr)] items-center gap-4 rounded-[22px] border border-white/15 bg-[#0a1036] px-5">
            <img
              src={bankAsset.url}
              alt=""
              width={1536}
              height={1024}
              className="h-auto w-[78px]"
            />
            <span className="h-[52px] w-px" style={{ backgroundColor: GOLD }} />
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[12.5px] text-[#a9b1d9]">
                <Wallet className="h-4 w-4 shrink-0" style={{ color: GOLD }} />
                <span className="truncate">Available Balance</span>
              </p>
              <p className="mt-1 truncate text-[23px] font-semibold leading-none">
                {formatMmk(BALANCE)} <span className="text-[18px]">MMK</span>
              </p>
            </div>
          </section>

          {/* Form */}
          <form
            className="mt-4 flex flex-col"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            <section
              className="overflow-hidden rounded-[22px] border-[1.5px] bg-[#070c30]"
              style={{ borderColor: GOLD }}
            >
              <div className="flex items-center gap-3.5 rounded-b-[18px] bg-[#1a2048] px-4 py-3">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: GOLD }}
                >
                  <Info className="h-[18px] w-[18px] text-[#0b0f2e]" strokeWidth={2.5} />
                </span>
                <p className="min-w-0 text-[12.5px] leading-[1.3]">
                  Please enter your bank details carefully.
                  <br />
                  <span className="text-[#c5cbea]">Make sure the information is correct.</span>
                </p>
              </div>

              <div className="flex flex-col gap-3 px-3 pb-3.5 pt-3">
                <Field
                  id="bank-name"
                  label="Bank Name"
                  placeholder="Enter your bank name"
                  value={bankName}
                  onChange={setBankName}
                  labelIcon={<Landmark className="h-6 w-6" />}
                  trailing={<Landmark className="h-5 w-5 text-[#8f97c9]" />}
                />
                <Field
                  id="account-number"
                  label="Bank Account Number"
                  placeholder="Enter your bank account number"
                  value={accountNumber}
                  onChange={(v) => setAccountNumber(v.replace(/\D/g, ""))}
                  inputMode="numeric"
                  labelIcon={<CreditCard className="h-6 w-6" />}
                  trailing={<Grid3x3 className="h-5 w-5 text-[#8f97c9]" />}
                />
                <Field
                  id="account-name"
                  label="Bank Account Name"
                  placeholder="Enter account holder name"
                  value={accountName}
                  onChange={setAccountName}
                  labelIcon={<User className="h-6 w-6" />}
                  trailing={<User className="h-5 w-5 text-[#8f97c9]" />}
                />
                <Field
                  id="amount"
                  label="Withdrawal Amount"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(v) => setAmount(v.replace(/\D/g, "").replace(/^0+(?=\d)/, ""))}
                  inputMode="numeric"
                  labelIcon={<CircleDollarSign className="h-6 w-6" />}
                  trailing={
                    <button
                      type="button"
                      onClick={() => setAmount(String(BALANCE))}
                      className="-mr-2.5 flex h-8 items-center rounded-full border-[1.5px] px-3.5 text-[15px] font-semibold"
                      style={{ borderColor: GOLD, color: GOLD }}
                    >
                      MAX
                    </button>
                  }
                />
              </div>
            </section>

            {/* Fee summary */}
            <section
              className="mt-2 grid h-[64px] grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] items-center gap-2 rounded-[22px] border-[1.5px] bg-[#0a1036] px-2.5"
              style={{ borderColor: GOLD }}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#141a4a]">
                  <Calculator className="h-5 w-5" style={{ color: GOLD }} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] text-[#a9b1d9]">Transaction Fee</p>
                  <p className="truncate text-[15px] font-medium" style={{ color: GOLD }}>
                    {formatMmk(FEE)} MMK
                  </p>
                </div>
              </div>
              <span className="h-9 w-px" style={{ backgroundColor: GOLD }} />
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#141a4a]">
                  <Wallet className="h-5 w-5 text-[#1fd67c]" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] text-[#a9b1d9]">You Will Receive</p>
                  <p
                    data-testid="receive-amount"
                    className="truncate text-[15px] font-semibold text-[#1fd67c]"
                  >
                    {formatMmk(receive)} MMK
                  </p>
                </div>
              </div>
            </section>

            <button
              type="submit"
              className="mt-5 flex h-[52px] w-full items-center justify-center gap-3 rounded-full text-[17px] font-semibold text-[#0b0f2e]"
              style={{ backgroundColor: GOLD }}
            >
              <Send className="h-5 w-5" strokeWidth={2.5} />
              Confirm Withdrawal
            </button>

            <div className="mx-auto mt-3 flex w-[90%] items-center gap-3 rounded-xl border border-white/15 bg-[#0a1036] px-4 py-2">
              <ShieldCheck className="h-6 w-6 shrink-0" style={{ color: GOLD }} />
              <p className="min-w-0 text-[12px] leading-[1.3] text-[#a9b1d9]">
                Your withdrawal request will be processed within{" "}
                <span style={{ color: GOLD }}>1 – 24 hours</span>.
              </p>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  labelIcon,
  trailing,
  inputMode,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  labelIcon: ReactNode;
  trailing: ReactNode;
  inputMode?: "numeric";
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-3 pl-1 text-[13.5px] font-medium">
        <span className="shrink-0" style={{ color: GOLD }}>
          {labelIcon}
        </span>
        <span className="min-w-0 truncate">
          {label} <span className="text-[#ff2d2d]">*</span>
        </span>
      </label>
      <div className="mt-1.5 grid h-[42px] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-white/20 bg-[#0a1036] px-3.5">
        <input
          id={id}
          type="text"
          {...(inputMode ? { inputMode } : {})}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="h-full w-full min-w-0 bg-transparent text-[15px] text-white outline-hidden placeholder:text-[#8f97c9]"
        />
        {trailing}
      </div>
    </div>
  );
}
