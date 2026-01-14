import { NextResponse } from "next/server";
import { mockDb } from "../../../../lib/mock-db";
import { MedicalFile } from "../../../../types/medical-file";
import { ApiResponse } from "../../../../types/api";

export async function GET() {
  return NextResponse.json<ApiResponse<MedicalFile[]>>({
    success: true,
    data: mockDb.files,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { fileName, fileType, fileUrl } = body;

  if (!fileName || !fileType || !fileUrl) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  const newFile: MedicalFile = {
    id: crypto.randomUUID(),
    userId: mockDb.users[0]?.id ?? "unknown",
    fileName,
    fileType,
    fileUrl,
    uploadedAt: new Date().toISOString(),
  };

  mockDb.files.push(newFile);

  return NextResponse.json<ApiResponse<MedicalFile>>(
    { success: true, data: newFile },
    { status: 201 }
  );
}
