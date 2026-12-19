export default async function handler(req, res) {
  const token = process.env.GITHUB_TOKEN;
  const owner = "alfonsocamacho00089-cloud";
  const repo = "BcvEuroapp.py";
  const workflow = "actualizar_bcveuro.yml";

  if (!token) {
    return res.status(500).json({ ok: false, error: "Falta GITHUB_TOKEN en Vercel" });
  }

  try {
    const r = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/actions/workflows/${workflow}/dispatches`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "User-Agent": "vercel-disparar-action",
        },
        body: JSON.stringify({ ref: "main" }),
      }
    );

    if (!r.ok) {
      return res.status(r.status).json({ ok: false, error: await r.text() });
    }

    return res.status(200).json({ ok: true, msg: "actualizar_bcveuro.yml disparado" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: String(err) });
  }
}
