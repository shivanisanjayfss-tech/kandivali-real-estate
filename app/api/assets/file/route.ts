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

    const decodedPath = decodeURIComponent(relPath);

    // Try public/property-assets/ first, then property-assets/, then fallback without Images & Videos/
    let absolutePath = path.resolve(process.cwd(), 'public', decodedPath);
    if (!fs.existsSync(absolutePath)) {
      absolutePath = path.resolve(process.cwd(), decodedPath);
    }
    if (!fs.existsSync(absolutePath)) {
      const altPath = decodedPath.replace(/Images %26 Videos[\/\\]|Images & Videos[\/\\]/g, '');
      absolutePath = path.resolve(process.cwd(), altPath);
    }

    if (!fs.existsSync(absolutePath)) {
      console.error(`Asset API: File not found for path '${decodedPath}'. Searched: ${absolutePath}`);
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

    const fileBuffer = fs.readFileSync(absolutePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': stat.size.toString(),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err: any) {
    console.error('Error serving asset file:', err);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
