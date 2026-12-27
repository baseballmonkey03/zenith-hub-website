export default async function handler(req, res) {
  if (req.headers["x-zenith-loader"] !== "1") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.status(404).send(getBrowserPage());
  }

  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      return res.status(500).send("GitHub token is not configured");
    }

    const response = await fetch(
      "https://api.github.com/repos/baseballmonkey03/zenith-hub-source/contents/ui.hub?ref=main",
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.raw",
          "X-GitHub-Api-Version": "2022-11-28"
        }
      }
    );

    if (!response.ok) {
      return res.status(502).send("Unable to retrieve UI");
    }

    const uiSource = await response.text();

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(uiSource);
  } catch {
    return res.status(500).send("UI loader error");
  }
}

function getBrowserPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Zenith Hub</title>
  <style>
    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: #090909;
      color: #f1f1f1;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .card {
      width: 100%;
      max-width: 440px;
      padding: 42px 34px;
      text-align: center;
      background: #111;
      border: 1px solid #292929;
      border-radius: 16px;
      box-shadow: 0 24px 80px rgba(0,0,0,.35);
    }

    .brand {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #dedede;
      margin-bottom: 38px;
    }

    .status {
      display: inline-block;
      padding: 7px 12px;
      border: 1px solid #343434;
      border-radius: 30px;
      color: #aaa;
      font-size: 11px;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 20px;
    }

    h1 {
      margin: 0 0 13px;
      font-size: 30px;
      letter-spacing: -1px;
    }

    p {
      margin: 0 auto;
      max-width: 320px;
      color: #929292;
      font-size: 14px;
      line-height: 1.7;
    }

    a {
      display: inline-block;
      margin-top: 30px;
      padding: 12px 22px;
      border-radius: 8px;
      background: #e8e8e8;
      color: #111;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      transition: background .2s ease;
    }

    a:hover { background: #fff; }

    .footer {
      margin-top: 34px;
      color: #555;
      font-size: 11px;
      letter-spacing: .5px;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="brand">Zenith Hub</div>
    <div class="status">UI endpoint</div>
    <h1>Not a browser page.</h1>
    <p>This endpoint provides the Zenith Hub interface to the external Matcha loader. It isn't meant to be opened directly in your browser.</p>
    <a href="https://zenith-hub-website.vercel.app/">Visit Zenith Hub</a>
    <div class="footer">ZENITH HUB · BLOX FRUITS</div>
  </main>
</body>
</html>`;
}
