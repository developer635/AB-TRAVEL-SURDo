import { createClient } from '@supabase/supabase-js';

const bucketName = process.env.SUPABASE_STORAGE_BUCKET || 'ab-travel-media';
const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

export const hasRemoteStorage = Boolean(supabaseUrl && serviceKey);
export const storageBucket = bucketName;
export const supabaseStorage = hasRemoteStorage
  ? createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

let bucketReady = null;

export async function ensureStorageBucket() {
  if (!supabaseStorage) throw new Error('Supabase Storage sozlamalari topilmadi.');
  if (!bucketReady) {
    bucketReady = (async () => {
      const { data, error } = await supabaseStorage.storage.getBucket(bucketName);
      if (error && error.message?.toLowerCase().includes('not found')) {
        const created = await supabaseStorage.storage.createBucket(bucketName, {
          public: true,
          fileSizeLimit: 100 * 1024 * 1024,
          allowedMimeTypes: ['image/*', 'video/*'],
        });
        if (created.error) throw created.error;
      } else if (error) {
        throw error;
      } else if (data && !data.public) {
        const updated = await supabaseStorage.storage.updateBucket(bucketName, { public: true });
        if (updated.error) throw updated.error;
      }
    })().catch((error) => {
      bucketReady = null;
      throw error;
    });
  }
  return bucketReady;
}
