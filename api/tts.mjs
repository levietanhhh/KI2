// Vercel Node.js Function — Vietnamese TTS Proxy (/api/tts?q=...&tl=vi)
export async function GET(request) {
  try {
    const url = new URL(request.url);
    const rawQ = (url.searchParams.get("q") || "").trim();
    const tl = url.searchParams.get("tl") === "en" ? "en" : "vi";

    if (!rawQ) {
      return new Response("Missing query parameter q", { status: 400 });
    }

    const text = rawQ.slice(0, 200);
    const upstreamUrl =
      "https://translate.google.com/translate_tts?ie=UTF-8&tl=" +
      encodeURIComponent(tl) +
      "&client=tw-ob&q=" +
      encodeURIComponent(text);

    const upstream = await fetch(upstreamUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        Referer: "https://translate.google.com/"
      },
      signal: request.signal
    });

    if (!upstream.ok) {
      console.error("TTS upstream error", upstream.status, upstream.statusText);
      return new Response("TTS upstream unavailable", { status: 502 });
    }

    const buf = await upstream.arrayBuffer();
    return new Response(buf, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400, s-maxage=604800",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (err) {
    console.error("TTS handler error", err);
    return new Response("Internal TTS error", { status: 500 });
  }
}
