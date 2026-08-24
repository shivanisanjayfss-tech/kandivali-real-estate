import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { scanPropertyAssets } from '@/lib/assetScanner';

export const dynamic = 'force-dynamic';

const assetsFilePath = path.join(process.cwd(), 'data', 'assets.json');

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const project = searchParams.get('project');
    const type = searchParams.get('type'); // 'image' | 'video' | 'document' | 'all'
    const search = searchParams.get('search');
    const hideDuplicates = searchParams.get('hideDuplicates') === 'true';

    let payload = { scannedAt: '', totalAssetsCount: 0, duplicatesCount: 0, assets: [] };

    if (fs.existsSync(assetsFilePath)) {
      const fileData = fs.readFileSync(assetsFilePath, 'utf8');
      payload = JSON.parse(fileData || '{}');
    } else {
      // Auto scan on first access if JSON doesn't exist
      const assetsDirPath = path.join(process.cwd(), 'property-assets');
      const { assets, duplicatesCount } = scanPropertyAssets(assetsDirPath);
      payload = {
        scannedAt: new Date().toISOString(),
        totalAssetsCount: assets.length,
        duplicatesCount,
        assets: assets as any,
      };
      fs.writeFileSync(assetsFilePath, JSON.stringify(payload, null, 2));
    }

    let filtered = payload.assets as any[];

    if (project && project !== 'All') {
      filtered = filtered.filter((a) => a.projectName.toLowerCase() === project.toLowerCase());
    }

    if (type && type !== 'all') {
      filtered = filtered.filter((a) => a.fileType === type);
    }

    if (search) {
      const query = search.toLowerCase();
      filtered = filtered.filter((a) => a.filename.toLowerCase().includes(query) || a.projectName.toLowerCase().includes(query));
    }

    if (hideDuplicates) {
      filtered = filtered.filter((a) => !a.isDuplicate);
    }

    // Extract unique project list
    const projectsList = Array.from(new Set(payload.assets.map((a: any) => a.projectName)));

    return NextResponse.json({
      scannedAt: payload.scannedAt,
      totalCount: payload.assets.length,
      filteredCount: filtered.length,
      duplicatesCount: payload.duplicatesCount,
      projectsList,
      assets: filtered,
    });
  } catch (error) {
    console.error('Error fetching assets:', error);
    return NextResponse.json({ error: 'Failed to fetch assets' }, { status: 500 });
  }
}
