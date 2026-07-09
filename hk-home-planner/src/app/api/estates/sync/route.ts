import { NextResponse } from "next/server";
import { syncMarketLaunches, getAllEstates } from "@/lib/marketSync";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST() {
  try {
    const result = await syncMarketLaunches();
    const estates = getAllEstates();

    return NextResponse.json({
      ...result,
      totalEstates: estates.length,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "同步失敗",
        syncedAt: new Date().toISOString(),
        fetchedArticles: 0,
        parsedLaunches: 0,
        added: 0,
        skipped: 0,
        newEstates: [],
        errors: [err instanceof Error ? err.message : "未知錯誤"],
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return POST();
}
