/**
 * Generated database types from Supabase schema.
 *
 * Run `pnpm db:types` to regenerate after migration changes.
 *
 * For initial scaffold, this is a placeholder. Will be replaced after
 * applying first migration in M1 (per Implementation Plan).
 */
export type Database = {
  public: {
    Tables: {
      // Will be populated by `supabase gen types`
      [key: string]: {
        Row: Record<string, unknown>
        Insert: Record<string, unknown>
        Update: Record<string, unknown>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
