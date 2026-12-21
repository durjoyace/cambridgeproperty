import { describe, expect, it } from "vitest";
import { propertySubmissionSchema } from "../lib/validation/property-submission";

const example = {
  assetType: "Residential", unitCount: 2, market: "Boston", state: "MA",
  dealStructure: "Sale", ownerName: "Example", email: "owner@example.com",
};

describe("property inquiry validation", () => {
  it("preserves optional field defaults", () => {
    expect(propertySubmissionSchema.parse(example)).toEqual({
      ...example, askingPrice: "", phone: "", additionalNotes: "",
    });
  });
  it.each([{ unitCount: -1 }, { unitCount: 1.2 }, { email: "invalid" }, { ownerName: "" }])(
    "rejects invalid details %o", fields => {
      expect(propertySubmissionSchema.safeParse({ ...example, ...fields }).success).toBe(false);
    }
  );
});
