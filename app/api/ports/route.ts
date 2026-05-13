import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/app/lib/mongodb";
import { DB_NAME } from "@/app/lib/config";
import { ChargerPort } from "@/app/lib/types";

const COLLECTION_NAME = "ports";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const ports = await db
      .collection<ChargerPort>(COLLECTION_NAME)
      .find({})
      .toArray();

    return NextResponse.json(ports);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch port data" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ChargerPort>;

    if (typeof body.id !== "number") {
      return NextResponse.json(
        { error: "Please use a numeric port id" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const result = await db.collection<ChargerPort>(COLLECTION_NAME).updateOne(
      { id: body.id },
      { $set: body }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "Port not found" },
        { status: 404 }
      );
    }

    const updatedPort = await db
      .collection<ChargerPort>(COLLECTION_NAME)
      .findOne({ id: body.id });

    return NextResponse.json(updatedPort);
  } catch {
    return NextResponse.json(
      { error: "Failed to update port data" },
      { status: 500 }
    );
  }
}

