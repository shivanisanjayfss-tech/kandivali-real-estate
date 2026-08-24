import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { scanPropertyAssets } from '@/lib/assetScanner';

export const dynamic = 'force-dynamic';

const assetsFilePath = path.join(process.cwd(), 'data', 'assets.json');

export async function POST() {
  try {
    const assetsDirPath = path.join(process.cwd(), 'property-assets');
    const { assets, duplicatesCount } = scanPropertyAssets(assetsDirPath);

    const payload = {
      scannedAt: new Date().toISOString(),
      totalAssetsCount: assets.length,
      duplicatesCount,
      assets,
    };

    fs.writeFileSync(assetsFilePath, JSON.stringify(payload, null, 2));

    return NextResponse.json({
      success: true,
      message: `Scanned ${assets.length} assets across projects (${duplicatesCount} duplicates detected).`,
      scannedAt: payload.scannedAt,
      totalAssetsCount: assets.length,
      duplicatesCount,
      assets,
    });
  } catch (error) {
    console.error('Error scanning assets:', error);
    return NextResponse.json({ error: 'Failed to scan assets directory' }, { status: 500 });
  }
}
