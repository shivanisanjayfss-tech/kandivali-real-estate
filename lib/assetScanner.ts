import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export interface AssetMetadata {
  id: string;
  projectName: string;
  fileType: 'image' | 'video' | 'document';
  filename: string;
  relativePath: string;
  absolutePath: string;
  fileSizeBytes: number;
  fileSizeFormatted: string;
  fileHash: string;
  dimensions?: string;
  duration?: string;
  importedAt: string;
  isDuplicate?: boolean;
}

const SUPPORTED_IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.bmp']);
const SUPPORTED_VIDEO_EXTS = new Set(['.mp4', '.mov', '.avi', '.mkv', '.webm', '.m4v']);
const SUPPORTED_DOC_EXTS = new Set(['.pdf', '.docx', '.doc']);

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function calculateFileHash(filePath: string): string {
  try {
    const fileBuffer = fs.readFileSync(filePath);
    const hashSum = crypto.createHash('md5');
    hashSum.update(fileBuffer);
    return hashSum.digest('hex');
  } catch (err) {
    return `hash-${fs.statSync(filePath).size}-${path.basename(filePath)}`;
  }
}

// Simple header inspection for image dimensions without external heavy binary deps
function getImageDimensions(filePath: string, ext: string): string | undefined {
  try {
    const buffer = fs.readFileSync(filePath);
    if (ext === '.png' && buffer.length >= 24) {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      return `${width} x ${height}`;
    }
    if ((ext === '.jpg' || ext === '.jpeg') && buffer.length > 2) {
      let offset = 2;
      while (offset < buffer.length) {
        const marker = buffer.readUInt16BE(offset);
        if (marker === 0xFFC0 || marker === 0xFFC2) {
          const height = buffer.readUInt16BE(offset + 5);
          const width = buffer.readUInt16BE(offset + 7);
          return `${width} x ${height}`;
        }
        offset += 2 + buffer.readUInt16BE(offset + 2);
      }
    }
  } catch (err) {
    // fallback if header parsing fails
  }
  return undefined;
}

export function scanPropertyAssets(rootDirPath: string): { assets: AssetMetadata[]; duplicatesCount: number } {
  const assets: AssetMetadata[] = [];
  const seenHashes = new Set<string>();
  let duplicatesCount = 0;

  if (!fs.existsSync(rootDirPath)) {
    return { assets: [], duplicatesCount: 0 };
  }

  function walk(currentDir: string, currentProjectName: string) {
    const items = fs.readdirSync(currentDir, { withFileTypes: true });

    for (const item of items) {
      const fullPath = path.join(currentDir, item.name);
      
      if (item.isDirectory()) {
        // Top-level folder defines project name if not set yet
        const nextProjectName = currentProjectName === 'Root' ? item.name.replace(/_/g, ' ') : currentProjectName;
        walk(fullPath, nextProjectName);
      } else if (item.isFile()) {
        const ext = path.extname(item.name).toLowerCase();
        let fileType: 'image' | 'video' | 'document' | null = null;

        if (SUPPORTED_IMAGE_EXTS.has(ext)) fileType = 'image';
        else if (SUPPORTED_VIDEO_EXTS.has(ext)) fileType = 'video';
        else if (SUPPORTED_DOC_EXTS.has(ext)) fileType = 'document';

        if (fileType) {
          const stats = fs.statSync(fullPath);
          const fileHash = calculateFileHash(fullPath);
          const isDuplicate = seenHashes.has(fileHash);

          if (isDuplicate) {
            duplicatesCount++;
          } else {
            seenHashes.add(fileHash);
          }

          const relativePath = path.relative(process.cwd(), fullPath).replace(/\\/g, '/');
          const dimensions = fileType === 'image' ? getImageDimensions(fullPath, ext) : undefined;
          const duration = fileType === 'video' ? 'Video File' : undefined;

          assets.push({
            id: `asset-${fileHash.substring(0, 10)}-${assets.length}`,
            projectName: currentProjectName === 'Root' ? 'General Assets' : currentProjectName,
            fileType,
            filename: item.name,
            relativePath,
            absolutePath: fullPath,
            fileSizeBytes: stats.size,
            fileSizeFormatted: formatFileSize(stats.size),
            fileHash,
            dimensions: dimensions || (fileType === 'image' ? 'Original Size' : undefined),
            duration,
            importedAt: stats.mtime.toISOString(),
            isDuplicate,
          });
        }
      }
    }
  }

  walk(rootDirPath, 'Root');
  return { assets, duplicatesCount };
}
