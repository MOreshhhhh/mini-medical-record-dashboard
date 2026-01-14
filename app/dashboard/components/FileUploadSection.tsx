"use client";

import { useState } from "react";

type FileType =
  | "lab_report"
  | "prescription"
  | "x_ray"
  | "blood_report"
  | "mri_scan"
  | "ct_scan";

type Props = {
  onUploadSuccess: () => void;
};

export function FileUploadSection({ onUploadSuccess }: Props) {
  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState<FileType>("lab_report");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setSuccess(false);

    const response = await fetch("/api/files", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName,
        fileType,
        fileUrl: "/mock-file.pdf"
      })
    });

    if (!response.ok) {
      setError("Failed to upload file");
      setLoading(false);
      return;
    }

    setFileName("");
    setSuccess(true);
    setLoading(false);
    onUploadSuccess();
  };

  return (
    <div className="border rounded p-4 bg-white">
      <h2 className="text-lg font-medium mb-4">Upload Medical File</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          value={fileType}
          onChange={(e) => setFileType(e.target.value as FileType)}
          className="w-full border p-2 rounded"
        >
          <option value="lab_report">Lab Report</option>
          <option value="prescription">Prescription</option>
          <option value="x_ray">X-Ray</option>
          <option value="blood_report">Blood Report</option>
          <option value="mri_scan">MRI Scan</option>
          <option value="ct_scan">CT Scan</option>
        </select>

        <input
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="File name"
          className="w-full border p-2 rounded"
          required
        />

        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-600">File uploaded</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white p-2 rounded"
        >
          {loading ? "Uploading…" : "Submit"}
        </button>
      </form>
    </div>
  );
}
