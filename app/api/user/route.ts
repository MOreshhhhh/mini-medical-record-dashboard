import { NextResponse } from "next/server";
import { mockDb } from "../../../../lib/mock-db";
import { ApiResponse } from "../../../../types/api";
import { User } from "../../../../types/user";

export async function GET() {
  const user = mockDb.users[0];

  if (!user) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  return NextResponse.json<ApiResponse<User>>({
    success: true,
    data: user,
  });
}
