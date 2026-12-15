import "server-only";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL, serviceRoleConfigured } from "./env";

/** Service-role client. Server only: used for lead inserts after validation, never sent to the browser. */
export function serviceClient() {
  if (!serviceRoleConfigured()) return null;
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}
