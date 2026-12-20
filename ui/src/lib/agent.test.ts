// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from "vitest";
import { parseCandidateText } from "./agent";

describe("parseCandidateText", () => {
  it("accepts comma, semicolon and newline separated symbols", () => {
    expect(parseCandidateText("btcusdt, AAPL\nmsft; eurusd")).toEqual([
      "BTCUSDT",
      "AAPL",
      "MSFT",
      "EURUSD",
    ]);
  });
});
