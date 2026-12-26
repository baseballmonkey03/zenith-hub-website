export default async function handler(req, res) {
  // Only respond to requests carrying the Matcha loader header.
  if (req.headers["x-zenith-loader"] !== "1") {
    return res.status(404).send("Not found");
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
