<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TheStadiumBuilder | Custom VRFS Stadium Builds</title>
  <style>
    :root {
      --primary: #5865F2;
      --primary-hover: #4752C4;
      --bg-dark: #0f1117;
      --bg-card: #1a1d29;
      --text-main: #ffffff;
      --text-muted: #94a3b8;
      --accent: #22c55e;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      background-color: var(--bg-dark);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 2rem;
      background: rgba(15, 17, 23, 0.9);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .logo-area h1 {
      font-size: 1.25rem;
      letter-spacing: 0.5px;
    }

    .nav-actions {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .btn {
      background-color: var(--primary);
      color: white;
      border: none;
      padding: 0.6rem 1.2rem;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s, transform 0.1s;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
    }

    .btn:hover {
      background-color: var(--primary-hover);
      transform: translateY(-1px);
    }

    .btn-admin {
      background-color: var(--accent);
      display: none; /* Unlocked when logged in as admin */
    }

    .btn-admin:hover {
      background-color: #16a34a;
    }

    .hero {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 4rem 2rem;
      background: linear-gradient(to bottom, rgba(88, 101, 242, 0.05), transparent);
    }

    .hero h2 {
      font-size: 3rem;
      margin-bottom: 1rem;
      max-width: 800px;
    }

    .hero p {
      font-size: 1.2rem;
      color: var(--text-muted);
      margin-bottom: 2rem;
      max-width: 600px;
    }

    .user-badge {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      background: var(--bg-card);
      padding: 0.4rem 1rem;
      border-radius: 30px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .user-badge img {
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }

    footer {
      text-align: center;
      padding: 1.5rem;
      color: var(--text-muted);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.9rem;
    }
  </style>
</head>
<body>

  <header>
    <div class="logo-area">
      <h1>🏟️ TheStadiumBuilder</h1>
    </div>
    <div class="nav-actions" id="navActions">
      <!-- Dynamic Auth Area -->
      <button class="btn" id="loginBtn" onclick="handleDiscordLogin()">
        Login with Discord
      </button>
    </div>
  </header>

  <main class="hero">
    <h2>Custom VRFS Stadium Builds</h2>
    <p>Professional, custom-designed stadiums built for elite VRFS performance, immersive atmosphere, and seamless management.</p>
    <div style="display: flex; gap: 1rem;">
      <a href="#build" class="btn">Explore Builds</a>
      <button class="btn btn-admin" id="adminShield" onclick="openAdminPanel()">🛡️ Admin Panel</button>
    </div>
  </main>

  <footer>
    &copy; 2026 TheStadiumBuilder. All rights reserved.
  </footer>

  <script>
    const BOT_API_URL = 'https://thestadiumbuilder.onrender.com';

    // Discord Login Handler
    async function handleDiscordLogin() {
      try {
        const res = await fetch(`${BOT_API_URL}/api/auth/config`);
        const data = await res.json();
        const clientId = data.clientId;
        const redirectUri = window.location.origin + window.location.pathname;
        window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=identify`;
      } catch (err) {
        alert('Could not start Discord login. Make sure the backend on Render is running!');
      }
    }

    // Check Login State and OAuth Code on Page Load
    window.addEventListener('DOMContentLoaded', async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      
      if (code) {
        try {
          const redirectUri = window.location.origin + window.location.pathname;
          const res = await fetch(`${BOT_API_URL}/api/auth/discord`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, redirectUri })
          });
          const data = await res.json();
          if (res.ok) {
            localStorage.setItem('tsb_user', JSON.stringify(data.user));
            localStorage.setItem('tsb_token', data.token);
            window.history.replaceState({}, document.title, window.location.pathname);
            location.reload();
          } else {
            alert('Login failed: ' + data.error);
          }
        } catch (err) {
          console.error('Login error:', err);
        }
      }

      // Render User Profile & Admin Badge if logged in
      const savedUser = localStorage.getItem('tsb_user');
      const navActions = document.getElementById('navActions');
      const adminShield = document.getElementById('adminShield');

      if (savedUser) {
        const user = JSON.parse(savedUser);
        navActions.innerHTML = `
          <div class="user-badge">
            ${user.avatar ? `<img src="${user.avatar}" alt="Avatar">` : ''}
            <span>${user.globalName || user.username}</span>
          </div>
          <button class="btn" style="background-color: #ef4444;" onclick="logout()">Logout</button>
        `;

        // Check if user is admin via backend
        checkAdminStatus(user.id);
      }
    });

    async function checkAdminStatus(userId) {
      try {
        const token = localStorage.getItem('tsb_token');
        const res = await fetch(`${BOT_API_URL}/api/admin/orders`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          document.getElementById('adminShield').style.display = 'inline-flex';
        }
      } catch (e) {
        console.log('Not an admin or error checking status');
      }
    }

    function logout() {
      localStorage.removeItem('tsb_user');
      localStorage.removeItem('tsb_token');
      location.reload();
    }

    function openAdminPanel() {
      alert('Opening TSB Admin Panel...');
    }
  </script>
</body>
</html>
