import { supabase } from "./client";

export const RESULTS_TABLE = "mbti_results";

export async function saveMbtiResult(mbtiType: string, answers: string[]) {
  const { error } = await supabase
    .from(RESULTS_TABLE)
    .insert({ mbti_type: mbtiType, answers });

  if (error) {
    console.error("Failed to save MBTI result:", error.message);
  }
}

export async function fetchParticipantCount(): Promise<number> {
  const { count, error } = await supabase
    .from(RESULTS_TABLE)
    .select("*", { count: "exact", head: true });

  if (error) {
    console.error("Failed to fetch participant count:", error.message);
    return 0;
  }

  return count ?? 0;
}

export function subscribeToNewResults(onInsert: () => void) {
  const channel = supabase
    .channel("mbti_results_inserts")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: RESULTS_TABLE },
      () => onInsert()
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
