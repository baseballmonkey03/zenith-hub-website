
export default async function handler(req, res) {
  // Only respond to requests carrying the Matcha loader header.
  if (req.headers["x-zenith-loader"] !== "1") {
    return res.status(404).send("Not found");
  }

  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/baseballmonkey03/Zenith-Hub/refs/heads/main/hub.lua"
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
