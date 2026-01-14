import { NextResponse } from "next/server";
import { mockDb } from "../../../../../lib/mock-db";
import { ApiResponse } from "../../../../../types/api";

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const fileIndex = mockDb.files.findIndex(
    (file) => file.id === params.id
  );

  if (fileIndex === -1) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "File not found" },
      { status: 404 }
    );
  }

  mockDb.files.splice(fileIndex, 1);

  return NextResponse.json<ApiResponse<null>>({
    success: true,
  });
}
