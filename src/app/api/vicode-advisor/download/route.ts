/**
 * Vicode Advisor Download API Route
 *
 * GET /api/vicode-advisor/download?packageId=xxx
 *
 * Streams the pre-built .tar.gz package to the client for download.
 */

import { NextRequest, NextResponse } from 'next/server';
import { createReadStream, statSync } from 'fs';
import { getPackagePath } from '@/lib/vicode-tar-packager';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const packageId = searchParams.get('packageId');

  // Validate packageId
  if (!packageId || typeof packageId !== 'string') {
    return NextResponse.json(
      { error: 'Missing or invalid "packageId" query parameter.' },
      { status: 400 }
    );
  }

  // Validate packageId format (should be 8 hex chars)
  if (!/^[a-f0-9]{8}$/i.test(packageId)) {
    return NextResponse.json(
      { error: 'Invalid package ID format.' },
      { status: 400 }
    );
  }

  // Find the package
  const tarPath = getPackagePath(packageId);

  if (!tarPath) {
    return NextResponse.json(
      { error: 'Package not found. It may have expired or the ID is incorrect.' },
      { status: 404 }
    );
  }

  try {
    const stats = statSync(tarPath);

    // Stream the file
    const stream = createReadStream(tarPath);

    const headers = new Headers();
    headers.set('Content-Type', 'application/gzip');
    headers.set('Content-Disposition', `attachment; filename="vicode-${packageId}.tar.gz"`);
    headers.set('Content-Length', String(stats.size));
    headers.set('Cache-Control', 'public, max-age=3600');

    return new NextResponse(stream as unknown as ReadableStream, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('[vicode-advisor/download] Error:', error);
    return NextResponse.json(
      {
        error: 'Failed to read the package file.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
