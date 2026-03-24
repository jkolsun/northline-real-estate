import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const { name, email, phone, address } = data;
    if (!name || !email || !phone || !address) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Log submission for now — integrate with email service, CRM, or database later
    console.log("New lead submission:", {
      timestamp: new Date().toISOString(),
      ...data,
    });

    return NextResponse.json({ success: true, message: "Form submitted successfully" });
  } catch {
    return NextResponse.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
