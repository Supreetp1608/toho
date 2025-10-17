import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('document-summarizer');
    const collection = db.collection('documents');

    const documents = await collection
      .find({}, { projection: { content: 0 } })
      .sort({ uploadedAt: -1 })
      .toArray();

    return NextResponse.json(documents);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    );
  }
}