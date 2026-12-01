
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

function verifySession(req) {
  const cookies = (req.headers.cookie || '').split(';').map(c => c.trim());

  const session = cookies
    .find(c => c.startsWith('site_session='))
    ?.slice('site_session='.length);

  if (!session || !process.env.SESSION_SECRET) return false;

  const [payload, signature] = session.split('.');
  if (!payload || !signature) return false;

  const expected = crypto
    .createHmac('sha256', process.env.SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, 'base64url').toString()
    );
    return data.expires > Date.now();
  } catch {
    return false;
  }
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!verifySession(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    if (!process.env.SUPABASE_URL ||
        !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('Missing Supabase environment variables');
    }

    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const bucket = 'private-media';
    const expiry = 6 * 60 * 60;

    const [photo, music] = await Promise.all([
      supabase.storage.from(bucket).createSignedUrl('photo.jpg', expiry),
      supabase.storage.from(bucket).createSignedUrl('bg-music.mp3', expiry)
    ]);

    if (photo.error) {
      console.error('Photo error:', photo.error.message);
      throw new Error('Photo signing failed: ' + photo.error.message);
    }

    if (music.error) {
      console.error('Music error:', music.error.message);
      throw new Error('Music signing failed: ' + music.error.message);
    }

    return res.status(200).json({
      photo: photo.data.signedUrl,
      music: music.data.signedUrl
    });

  } catch (error) {
    console.error('Asset access error:', error.message);

    return res.status(500).json({
      error: 'Unable to load private assets'
    });
  }
};
