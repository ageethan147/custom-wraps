import { NextResponse } from "next/server";
import { getAllEstates, getMarketEstates } from "@/lib/marketSync";

export const dynamic = "force-dynamic";

export async function GET() {
  const estates = getAllEstates();
  const marketEstates = getMarketEstates();

  return NextResponse.json({
    estates,
    marketCount: marketEstates.length,
    total: estates.length,
    lastUpdated: new Date().toISOString(),
  });
}
