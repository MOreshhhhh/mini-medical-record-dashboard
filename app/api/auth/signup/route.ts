import { NextResponse } from "next/server";
import { mockDb } from "../../../../../lib/mock-db";
import { User } from "../../../../../types/user";
import { ApiResponse } from "../../../../../types/api";


export async function POST(request: Request) {
  const body = await request.json();
  const { fullName, email, gender, phoneNumber } = body;

  if (!fullName || !email || !gender || !phoneNumber) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  const newUser: User = {
    id: crypto.randomUUID(),
    fullName,
    email,
    gender,
    phoneNumber,
  };

  mockDb.users.push(newUser);

  return NextResponse.json<ApiResponse<User>>(
    { success: true, data: newUser },
    { status: 201 }
  );
}
