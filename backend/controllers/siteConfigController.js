import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { appendAuditLog, getSiteConfigRecord, saveSiteConfigRecord } from '../services/datastore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_UPLOADS_DIR = path.join(__dirname, '..', '..', 'frontend', 'public', 'uploads');

export async function getPublicSiteConfig(_req, res) {
  try {
    const siteConfig = await getSiteConfigRecord();
    return res.json({ siteConfig });
  } catch (err) {
    console.error('getPublicSiteConfig error:', err);
    return res.status(500).json({ error: 'Unable to load website configuration.' });
  }
}

export async function updateSiteConfigByAdmin(req, res) {
  try {
    const body = req.body || {};
    if (typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ error: 'Invalid website configuration payload.' });
    }

    const saved = await saveSiteConfigRecord({
      businessInfo: body.businessInfo || null,
      decorationModels: Array.isArray(body.decorationModels) ? body.decorationModels : null,
      cateringSections: Array.isArray(body.cateringSections) ? body.cateringSections : null,
      additionalFoodItems: Array.isArray(body.additionalFoodItems) ? body.additionalFoodItems : null,
      cateringStaffSalary: Number(body.cateringStaffSalary || 1000),
      entrancePhotos: Array.isArray(body.entrancePhotos) ? body.entrancePhotos : null,
      entranceVideos: Array.isArray(body.entranceVideos) ? body.entranceVideos : null,
      stageVideos: Array.isArray(body.stageVideos) ? body.stageVideos : null
    });

    await appendAuditLog('SITE_CONFIG_UPDATED', {
      modelsCount: saved.decorationModels?.length ?? 'unchanged',
      cateringSectionsCount: saved.cateringSections?.length ?? 'unchanged',
      entrancePhotosCount: saved.entrancePhotos?.length ?? 'unchanged',
      entranceVideosCount: saved.entranceVideos?.length ?? 'unchanged',
      stageVideosCount: saved.stageVideos?.length ?? 'unchanged'
    });

    return res.json({ siteConfig: saved });
  } catch (err) {
    console.error('updateSiteConfigByAdmin error:', err);
    return res.status(500).json({ error: 'Unable to save website configuration.' });
  }
}

export async function uploadMediaByAdmin(req, res) {
  try {
    const { fileName, dataUrl } = req.body || {};
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
      return res.status(400).json({ error: 'Please select a valid image or video file.' });
    }

    const match = dataUrl.match(/^data:(image|video)\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: 'Only image and video files are supported.' });
    }

    const extMap = { jpeg: 'jpg', 'svg+xml': 'svg', quicktime: 'mov' };
    const rawExt = match[2].toLowerCase();
    const ext = extMap[rawExt] || rawExt;
    const baseName = String(fileName || 'media')
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40);
    const uniqueName = `${baseName || 'upload'}-${crypto.randomBytes(3).toString('hex')}.${ext}`;

    await fs.mkdir(PUBLIC_UPLOADS_DIR, { recursive: true });
    const filePath = path.join(PUBLIC_UPLOADS_DIR, uniqueName);
    await fs.writeFile(filePath, Buffer.from(match[3], 'base64'));

    await appendAuditLog('MEDIA_UPLOADED', { file: uniqueName, type: match[1] });
    return res.status(201).json({ url: `/uploads/${uniqueName}` });
  } catch (err) {
    console.error('uploadMediaByAdmin error:', err);
    return res.status(500).json({ error: 'Failed to upload media file.' });
  }
}
