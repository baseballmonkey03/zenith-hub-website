
function getBrowserPage() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>404 — Not Found</title>
        <meta http-equiv="refresh" content="0;url=https://zenith-hub-website.vercel.app/">
        <script>
          window.location.replace("https://zenith-hub-website.vercel.app/");
        </script>
      </head>
      <body>
        <h1>404 — Not Found</h1>
      </body>
    </html>
  `;
}

export default async function handler(req, res) {
  const isRootLoader = req.query.source === "root";
  const isLegacyLoader = req.headers["x-zenith-loader"] === "1";

  if (!isRootLoader && !isLegacyLoader) {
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
      "https://api.github.com/repos/baseballmonkey03/zenith-hub-source/contents/hub.lua?ref=main",
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.raw",
          "X-GitHub-Api-Version": "2022-11-28"
        }
      }
    );

    if (!response.ok) {
      return res.status(502).send("Unable to retrieve script");
    }

    const script = await response.text();

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");

    return res.status(200).send(script);
  } catch {
    return res.status(500).send("Loader error");
  }
}
