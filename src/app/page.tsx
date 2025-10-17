'use client';

import { useState } from 'react';
import DocumentUpload from '@/components/DocumentUpload';
import DocumentList from '@/components/DocumentList';

export default function Home() {
  const [refreshList, setRefreshList] = useState(false);

  const handleUploadSuccess = () => {
    setRefreshList(!refreshList);
  };

  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Document Summarizer
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <DocumentUpload onUploadSuccess={handleUploadSuccess} />
          <DocumentList refresh={refreshList} />
        </div>
      </div>
    </main>
  );
}