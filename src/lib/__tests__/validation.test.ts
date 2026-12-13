import { describe, expect, it } from "vitest";
import { contactSchema, sanitizeText } from "@/lib/validation";

describe("sanitizeText", () => {
  it("strips angle brackets and control characters", () => {
    expect(sanitizeText("  <script>hello\u0007</script>  ")).toBe(
      "scripthello /script",
    );
  });
});

describe("contactSchema", () => {
  it("accepts valid reservation inquiry and normalizes email", () => {
    const result = contactSchema.safeParse({
      name: "Aarav Sharma",
      email: "AARAV@EXAMPLE.COM",
      phone: "+91 9876543210",
      inquiryType: "reservation",
      message: "Looking to book the Executive Suite for two nights.",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("aarav@example.com");
      expect(result.data.inquiryType).toBe("reservation");
    }
  });

  it("rejects short messages and invalid emails", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      message: "hi",
    });
    expect(result.success).toBe(false);
  });
});
