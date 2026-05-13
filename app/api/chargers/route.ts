import { NextResponse } from "next/server";
import clientPromise from "@/app/lib/mongodb";
import { DB_NAME } from "../../lib/config";
import { Charger } from "@/app/lib/types";

export async function GET() {
  try {
    const COLLECTION_NAME = "chargers"
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const chargers = await db
      .collection<Charger>(COLLECTION_NAME)
      .find({})
      .toArray();

    return NextResponse.json(chargers);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch charger data" },
      { status: 500 }
    );
  }
}