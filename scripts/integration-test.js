const fetch = global.fetch || require('node-fetch');

const BASE = process.env.BASE_URL || 'http://localhost:3000';

async function run() {
  try {
    console.log('Integration test base:', BASE);

    // Register
    const regResp = await fetch(`${BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'IT Test User',
        email: `it_test_${Date.now()}@example.com`,
        password: 'Test@12345',
        confirmPassword: 'Test@12345',
        role: 'STUDENT',
      }),
    });
    const regData = await regResp.json();
    console.log('register:', regResp.status, regData);

    // Login
    const loginResp = await fetch(`${BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: regData.user?.email || 'nonexistent@example.com', password: 'Test@12345' }),
    });
    const loginData = await loginResp.json();
    console.log('login:', loginResp.status, loginData);

    const token = loginData.token;

    // Me via token header
    const meResp = await fetch(`${BASE}/api/auth/me`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    const meData = await meResp.json();
    console.log('me (header):', meResp.status, meData);

    // Me via cookie
    const cookieResp = await fetch(`${BASE}/api/auth/me`, {
      method: 'GET',
      headers: { Cookie: `auth=${token}` },
    });
    const cookieData = await cookieResp.json();
    console.log('me (cookie):', cookieResp.status, cookieData);

    process.exit(0);
  } catch (err) {
    console.error('Integration test failed:', err);
    process.exit(1);
  }
}

run();
