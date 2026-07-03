import { createClient } from "@supabase/supabase-js";

// docs/supabase-info.md 에 기재된 값을 그대로 하드코딩하여 초기화합니다.
const SUPABASE_PROJECT_ID = "dlxmvhcvfrjrfkvhltwh";
const SUPABASE_URL = `https://${SUPABASE_PROJECT_ID}.supabase.co`;
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PJxoniHTxGaF7KDHocS9kQ_rtTvJPCv";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
