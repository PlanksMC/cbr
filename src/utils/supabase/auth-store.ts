"use client";

import { createClient } from "@/utils/supabase/client";

export type AuthSnapshot = {
  email: string | null;
  id: string | null;
};

const EMPTY: AuthSnapshot = { email: null, id: null };

let snapshot: AuthSnapshot = EMPTY;
let browserClient: ReturnType<typeof createClient> | null = null;
let started = false;
let unsubscribe: (() => void) | null = null;
const listeners = new Set<() => void>();

function getClient() {
  if (!browserClient) {
    browserClient = createClient();
  }
  return browserClient;
}

function updateSnapshot(next: AuthSnapshot) {
  if (next.email === snapshot.email && next.id === snapshot.id) return;
  snapshot = next;
  listeners.forEach((listener) => listener());
}

export function subscribeAuthState(listener: () => void) {
  listeners.add(listener);

  if (!started) {
    started = true;

    try {
      const supabase = getClient();

      void supabase.auth
        .getUser()
        .then(({ data }) => {
          updateSnapshot({
            email: data.user?.email ?? null,
            id: data.user?.id ?? null,
          });
        })
        .catch(() => {
          updateSnapshot(EMPTY);
        });

      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        updateSnapshot({
          email: session?.user.email ?? null,
          id: session?.user.id ?? null,
        });
      });

      unsubscribe = () => data.subscription.unsubscribe();
    } catch {
      // Missing browser configuration leaves the public navigation visible.
      updateSnapshot(EMPTY);
    }
  }

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0) {
      unsubscribe?.();
      unsubscribe = null;
      started = false;
    }
  };
}

export function getAuthSnapshot(): AuthSnapshot {
  return snapshot;
}

export function getServerAuthSnapshot(): AuthSnapshot {
  return EMPTY;
}
