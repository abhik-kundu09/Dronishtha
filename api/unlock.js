
const crypto = require('crypto');

function createSession(secret) {
  const payload = Buffer.from(
    JSON.stringify({
      expires: Date.now() + 12 * 60 * 60 * 1000
    })
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  return `${payload}.${signature}`;
}

module.exports = (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password } = req.body || {};

  if (
    typeof password !== 'string' ||
    !process.env.ACCESS_PASSWORD ||
    !process.env.SESSION_SECRET
  ) {
    return res.status(400).json({ error: 'Invalid request' });
  }

  const expected = Buffer.from(process.env.ACCESS_PASSWORD);
  const actual = Buffer.from(password);

  if (
    actual.length !== expected.length ||
    !crypto.timingSafeEqual(actual, expected)
  ) {
    return res.status(401).json({ error: 'Incorrect password' });
  }

  const session = createSession(process.env.SESSION_SECRET);

  res.setHeader(
    'Set-Cookie',
    `site_session=${session}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=43200`
  );

  return res.status(200).json({ success: true });
};
