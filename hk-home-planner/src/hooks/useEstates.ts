"use client";

import { useState, useCallback, useEffect } from "react";
import { Estate, SyncResult } from "@/types";
import { HousingType, Region } from "@/types";

const SYNC_CACHE_KEY = "hk-last-sync";
const SYNC_INTERVAL_MS = 6 * 60 * 60 * 1000;

interface UseEstatesReturn {
  estates: Estate[];
  marketCount: number;
  isSyncing: boolean;
  lastSync: string | null;
  syncError: string | null;
  lastSyncResult: SyncResult | null;
  syncMarket: () => Promise<void>;
  filterEstates: (
    region?: Region,
    housingType?: HousingType,
    searchQuery?: string,
    marketOnly?: boolean
  ) => Estate[];
  getEstateById: (id: string) => Estate | undefined;
  getUnitType: (estateId: string, unitTypeId: string) => ReturnType<typeof import("@/data/estates").getUnitType>;
}

export function useEstates(initialEstates: Estate[]): UseEstatesReturn {
  const [estates, setEstates] = useState<Estate[]>(initialEstates);
  const [marketCount, setMarketCount] = useState(
    initialEstates.filter((e) => e.source === "market").length
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncResult, setLastSyncResult] = useState<SyncResult | null>(null);

  const loadEstates = useCallback(async () => {
    try {
      const res = await fetch("/api/estates");
      if (!res.ok) return;
      const data = await res.json();
      setEstates(data.estates);
      setMarketCount(data.marketCount);
    } catch {
      // keep current
    }
  }, []);

  const syncMarket = useCallback(async () => {
    setIsSyncing(true);
    setSyncError(null);
    try {
      const res = await fetch("/api/estates/sync", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setSyncError(data.error || "同步失敗");
        return;
      }
      setLastSync(data.syncedAt);
      setLastSyncResult(data);
      localStorage.setItem(SYNC_CACHE_KEY, data.syncedAt);
      await loadEstates();
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : "同步失敗");
    } finally {
      setIsSyncing(false);
    }
  }, [loadEstates]);

  useEffect(() => {
    loadEstates();
    const cached = localStorage.getItem(SYNC_CACHE_KEY);
    if (cached) setLastSync(cached);
    const shouldAutoSync =
      !cached || Date.now() - new Date(cached).getTime() > SYNC_INTERVAL_MS;
    if (shouldAutoSync) {
      syncMarket();
    }
  }, [loadEstates, syncMarket]);

  const filterEstatesFn = useCallback(
    (
      region?: Region,
      housingType?: HousingType,
      searchQuery?: string,
      marketOnly?: boolean
    ) => {
      const q = searchQuery?.trim().toLowerCase();
      return estates.filter((e) => {
        if (region && e.region !== region) return false;
        if (housingType && e.housingType !== housingType) return false;
        if (marketOnly && e.source !== "market") return false;
        if (q) {
          const haystack = [e.name, e.nameEn, e.district, e.developer]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
    },
    [estates]
  );

  const getEstateById = useCallback(
    (id: string) => estates.find((e) => e.id === id),
    [estates]
  );

  const getUnitType = useCallback(
    (estateId: string, unitTypeId: string) => {
      const estate = estates.find((e) => e.id === estateId);
      return estate?.unitTypes.find((u) => u.id === unitTypeId);
    },
    [estates]
  );

  return {
    estates,
    marketCount,
    isSyncing,
    lastSync,
    syncError,
    lastSyncResult,
    syncMarket,
    filterEstates: filterEstatesFn,
    getEstateById,
    getUnitType,
  };
}
