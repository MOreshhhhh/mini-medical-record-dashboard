"use client";

import { useEffect, useState } from "react";

type MedicalFile = {
  id: string;
  fileName: string;
  fileType: string;
  fileUrl: string;
  uploadedAt: string;
};

type Props = {
  refreshKey: number;
};

export function FilesListSection({ refreshKey }: Props) {
  const [files, setFiles] = useState<MedicalFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFiles = async () => {
    setLoading(true);
    setError(null);

    const response = await fetch("/api/files");

    if (!response.ok) {
      setError("Failed to load files");
      setLoading(false);
      return;
    }

    const result = await response.json();
    setFiles(result.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchFiles();
  }, [refreshKey]);

  const handleDelete = async (id: string) => {
    const response = await fetch(`/api/files/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      alert("Failed to delete file");
      return;
    }

    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  if (loading) {
    return (
      <div className="border rounded p-4 bg-white">
        <p className="text-sm text-gray-500">Loading files…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border rounded p-4 bg-white">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="border rounded p-4 bg-white">
      <h2 className="text-lg font-medium mb-4">Uploaded Files</h2>

      {files.length === 0 ? (
        <p className="text-sm text-gray-500">No files uploaded yet.</p>
      ) : (
        <ul className="space-y-3">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center justify-between border p-3 rounded"
            >
              <div>
                <p className="font-medium">{file.fileName}</p>
                <p className="text-sm text-gray-500">
                  {file.fileType.replace("_", " ")}
                </p>
              </div>

              <div className="flex gap-3">
                <a
                  href={file.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline"
                >
                  View
                </a>

                <button
                  onClick={() => handleDelete(file.id)}
                  className="text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
