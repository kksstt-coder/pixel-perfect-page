import { describe, expect, it } from "vitest";

import { extractWalletAddress } from "@/lib/wallet-qr";

describe("extractWalletAddress", () => {
  it("keeps a plain address as it is", () => {
    expect(extractWalletAddress(" TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE \n")).toBe(
      "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE",
    );
  });

  it("takes the address out of a payment link", () => {
    expect(
      extractWalletAddress("ethereum:0x52908400098527886E0F7030069857D2E4169EE7@1?value=1e18"),
    ).toBe("0x52908400098527886E0F7030069857D2E4169EE7");
    expect(extractWalletAddress("tron:TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE?amount=5")).toBe(
      "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE",
    );
  });
});
