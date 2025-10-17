import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { parseDocument } from '@/lib/documentParser';
import { generateSummary } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const content = await parseDocument(buffer, file.type);
    const summary = await generateSummary(content);
    
    const client = await clientPromise;
    const db = client.db('document-summarizer');
    const collection = db.collection('documents');

    const document = {
      filename: file.name,
      content,
      summary,
      uploadedAt: new Date(),
      fileType: file.type,
      fileSize: file.size,
    };

    const result = await collection.insertOne(document);

    return NextResponse.json({
      id: result.insertedId,
      filename: file.name,
      summary,
      uploadedAt: document.uploadedAt,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process document' },
      { status: 500 }
    );
  }
}