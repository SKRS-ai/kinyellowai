/// <reference types="vite/client" />
import { useEffect, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Listing } from "./data";

/* ================= KIN YELLOW DATABASE CONNECTION =================
   Project: saejdlduvebyepjlofsd (Kin Yellow's own Supabase project).
   Keys are environment-only (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) —
   never committed, per the Dec 25, 2026 security pass.

   The directory renders instantly from its bundled registry
   (src/data/listings.json — the curated 169). This module is the live
   layer on top: when the database answers, its `businesses` rows are
   mapped into the same Listing shape and merged into the Directory.

   The businesses table's real columns are the ones its writer
   (kin_sync.py) upserts: name, jurisdiction, entity_type, address, city,
   state, website_url, claimed_status. The table carries no verification
   field, so database rows are always labelled unverified — a listing is
   only ever "verified" through completed RealAIID verification.

   NOTE (Dec 27, 2026): the project currently shows PAUSED in the
   Supabase dashboard (free-tier idle pause). A paused project does not
   answer queries, so until it is resumed — and until the Vercel env
   vars are set — fetchDbListings() returns null and the bundled
   directory stands on its own. Nothing here can break the site. */

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

interface BusinessRow {
  id?: number | string;
  name: string;
  entity_type?: string | null;
  jurisdiction?: string | null;
  city?: string | null;
  state?: string | null;
  claimed_status?: boolean | null;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function fetchDbListings(): Promise<Listing[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("businesses")
      .select("id, name, entity_type, jurisdiction, city, state, claimed_status")
      .order("name", { ascending: true })
      .limit(2000);
    if (error || !data || data.length === 0) return null;
    return (data as BusinessRow[])
      .filter((r) => r.name && r.name.trim())
      .map((r) => ({
        id: `DB-${r.id ?? slugify(r.name).toUpperCase()}`,
        name: r.name.trim(),
        category: (r.entity_type || "Business").trim(),
        city: (r.city || "").trim(),
        state: (r.state || "").trim(),
        /* kin_sync.py writes U.S. jurisdictions only; the row's own
           jurisdiction is a U.S. state, so the country is the USA. */
        country: "USA",
        slug: slugify(r.name),
        verified: false,
        source: "db" as const,
      }));
  } catch {
    return null;
  }
}

/* Live-refresh hook: null while the bundled registry stands alone;
   the merged database rows once the database answers with rows. */
export function useDbListings(): Listing[] | null {
  const [rows, setRows] = useState<Listing[] | null>(null);
  useEffect(() => {
    let live = true;
    fetchDbListings().then((r) => {
      if (live && r && r.length) setRows(r);
    });
    return () => {
      live = false;
    };
  }, []);
  return rows;
}
