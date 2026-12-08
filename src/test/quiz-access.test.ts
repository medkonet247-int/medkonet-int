import { describe, expect, it } from "vitest";
import { getQuizLinkDestination, QUIZ_URL } from "@/lib/quiz-access";

describe("Home quiz link destination", () => {
  it("keeps visitors on the join page while membership is loading", () => {
    expect(getQuizLinkDestination("visitor", true)).toEqual({ kind: "join", href: "/join" });
  });

  it.each(["visitor", "unverified", "pending", "rejected"] as const)(
    "directs %s accounts to Join MedKonet",
    (state) => {
      expect(getQuizLinkDestination(state, false)).toEqual({ kind: "join", href: "/join" });
    },
  );

  it.each(["approved", "admin"] as const)("keeps the existing quiz URL for %s accounts", (state) => {
    expect(getQuizLinkDestination(state, false)).toEqual({ kind: "quiz", href: QUIZ_URL });
  });
});