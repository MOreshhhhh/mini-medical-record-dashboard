"use client";

import { useState } from "react";
import { ProfileSection } from "./components/ProfileSection";
import { FileUploadSection } from "./components/FileUploadSection";
import { FilesListSection } from "./components/FilesListSection";

export default function DashboardPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshFiles = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-semibold mb-6">HFiles Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <ProfileSection />
        <FileUploadSection onUploadSuccess={refreshFiles} />
      </div>

      <FilesListSection refreshKey={refreshKey} />
    </div>
  );
}
