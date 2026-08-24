import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const relPath = searchParams.get('path');

    if (!relPath) {
      return new NextResponse('Path parameter missing', { status: 400 });
    }

    // Decode and resolve absolute filepath safely
    const decodedPath = decodeURIComponent(relPath);
    const absolutePath = path.resolve(process.cwd(), decodedPath);
    const rootPath = path.resolve(process.cwd());

    // Security check: ensure path stays inside workspace
    if (!absolutePath.startsWith(rootPath)) {
      return new NextResponse('Access denied', { status: 403 });
    }

    if (!fs.existsSync(absolutePath)) {
      return new NextResponse(`File not found: ${decodedPath}`, { status: 404 });
    }

    const stat = fs.statSync(absolutePath);
    if (!stat.isFile()) {
      return new NextResponse('Not a file', { status: 400 });
    }

    const ext = path.extname(absolutePath).toLowerCase();
    let contentType = 'application/octet-stream';

    if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
    else if (ext === '.png') contentType = 'image/png';
    else if (ext === '.webp') contentType = 'image/webp';
    else if (ext === '.gif') contentType = 'image/gif';
    else if (ext === '.mp4') contentType = 'video/mp4';
    else if (ext === '.pdf') contentType = 'application/pdf';

    const fileStream = fs.readFileSync(absolutePath);

    return new NextResponse(fileStream, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': stat.size.toString(),
        'Cache-Control': 'public, max-age=3600, must-revalidate',
      },
    });
  } catch (err: any) {
    console.error('Error serving asset file:', err);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
