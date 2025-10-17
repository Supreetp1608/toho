'use client';

import { useState, useEffect } from 'react';

interface Document {
  _id: string;
  filename: string;
  summary: string;
  uploadedAt: string;
  fileType: string;
  fileSize: number;
}

interface DocumentListProps {
  refresh: boolean;
}

export default function DocumentList({ refresh }: DocumentListProps) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = async () => {
    try {
      const response = await fetch('/api/documents');
      if (response.ok) {
        const data = await response.json();
        setDocuments(data);
      }
    } catch (error) {
      console.error('Failed to fetch documents:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [refresh]);

  if (loading) {
    return <div className="text-center py-4">Loading documents...</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Document History</h2>
      {documents.length === 0 ? (
        <p className="text-gray-500">No documents uploaded yet.</p>
      ) : (
        <div className="space-y-4">
          {documents.map((doc) => (
            <div key={doc._id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-800">{doc.filename}</h3>
                <span className="text-sm text-gray-500">
                  {new Date(doc.uploadedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="text-sm text-gray-600 mb-2">
                Type: {doc.fileType} | Size: {Math.round(doc.fileSize / 1024)} KB
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-sm text-gray-700">{doc.summary}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}