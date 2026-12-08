import type { MemberState } from "@/lib/session";

export const QUIZ_URL = "https://medkonet-daily-recall.lovable.app/admin";

export type QuizLinkDestination =
  | { kind: "quiz"; href: typeof QUIZ_URL }
  | { kind: "join"; href: "/join" };

export function getQuizLinkDestination(state: MemberState, loading: boolean): QuizLinkDestination {
  if (!loading && (state === "approved" || state === "admin")) {
    return { kind: "quiz", href: QUIZ_URL };
  }

  return { kind: "join", href: "/join" };
}