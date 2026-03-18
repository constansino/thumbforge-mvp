import { jsonrepair } from "jsonrepair";

const SYSTEM_PROMPT = `You are ThumbForge, a YouTube thumbnail strategist for creators, editors, and media teams.

Return strict JSON with this shape:
{
  "channelSummary": {
    "topic": "string",
    "audience": "string",
    "clickAngle": "string"
  },
  "variants": [
    {
      "name": "string",
      "headline": "string",
      "supportText": "string",
      "editPrompt": "string"
    }
  ],
  "testingNotes": ["string", "string", "string"],
  "servicePitch": {
    "offer": "string",
    "priceIdea": "string",
    "upsell": "string"
  }
}

Rules:
- Output exactly 3 variants.
- Headlines should be high-contrast, thumbnail-style, and short.
- Edit prompts should preserve the source image subject while making it more clickable.
- Return valid JSON only.`;

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>ThumbForge</title>
    <style>
      :root {
        --bg: #f6efe7;
        --bg2: #eef4fb;
        --panel: rgba(255,255,255,0.88);
        --ink: #181c23;
        --muted: #69707c;
        --line: rgba(24,28,35,0.10);
        --brand: #a44b20;
        --accent: #265b87;
        --shadow: 0 24px 70px rgba(24,28,35,0.12);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: Georgia, "Times New Roman", serif;
        background:
          radial-gradient(circle at 12% 18%, rgba(164,75,32,0.14), transparent 24%),
          radial-gradient(circle at 84% 12%, rgba(38,91,135,0.12), transparent 24%),
          linear-gradient(135deg, var(--bg), var(--bg2));
      }
      .page { width:min(1200px, calc(100vw - 32px)); margin:0 auto; padding:24px 0 60px; }
      .hero, .panel, .card {
        background: var(--panel);
        border: 1px solid var(--line);
        box-shadow: var(--shadow);
        backdrop-filter: blur(12px);
      }
      .hero { border-radius:32px; padding:30px; }
      .hero-top, .row { display:flex; gap:14px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
      .brand { text-transform:uppercase; letter-spacing:0.18em; font-size:0.9rem; }
      .chip { display:inline-block; padding:8px 12px; border-radius:999px; background:rgba(164,75,32,0.08); color:var(--brand); font-size:0.86rem; }
      .hero-grid { display:grid; grid-template-columns:1fr 1fr; gap:24px; align-items:end; margin-top:22px; }
      h1 { margin:12px 0; font-size:clamp(2.8rem,5vw,5.1rem); line-height:0.95; max-width:11ch; }
      .lead { color:var(--muted); max-width:58ch; line-height:1.66; }
      .points { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin-top:22px; }
      .point { border-radius:20px; padding:15px; background:rgba(255,255,255,0.58); border:1px solid rgba(24,28,35,0.08); }
      .point strong { display:block; margin-bottom:6px; }
      .pricebox { border-radius:28px; padding:22px; color:#fbfaf7; background:linear-gradient(180deg, rgba(24,28,35,0.98), rgba(164,75,32,0.92)); }
      .price { font-size:3rem; margin:8px 0; }
      .layout { display:grid; grid-template-columns:0.9fr 1.1fr; gap:20px; margin-top:22px; }
      .panel { border-radius:28px; padding:24px; }
      .sub { color:var(--muted); line-height:1.62; margin:0 0 18px; }
      form { display:grid; gap:14px; }
      label { display:grid; gap:8px; font-size:0.96rem; }
      input, textarea {
        width:100%;
        font:inherit;
        padding:14px 16px;
        border-radius:18px;
        border:1px solid rgba(24,28,35,0.12);
        background:rgba(255,255,255,0.92);
      }
      textarea { min-height:150px; resize:vertical; }
      button, .ghost { appearance:none; border:0; border-radius:999px; padding:14px 18px; font:inherit; cursor:pointer; }
      button { background:var(--brand); color:white; }
      .ghost { background:rgba(38,91,135,0.08); color:var(--accent); }
      button[disabled] { opacity:0.72; cursor:progress; }
      .results { display:grid; gap:14px; }
      .card { border-radius:22px; padding:18px; }
      .mini { color:var(--muted); font-size:0.93rem; }
      .variant { margin-top:14px; padding-top:14px; border-top:1px solid rgba(24,28,35,0.08); }
      .variant:first-of-type { margin-top:0; padding-top:0; border-top:0; }
      .ad-image { width:100%; display:block; border-radius:18px; border:1px solid rgba(24,28,35,0.08); margin-top:12px; }
      ul, ol { margin:0; padding-left:20px; }
      li + li { margin-top:8px; }
      .loading, .error { display:none; }
      .loading { color:var(--accent); }
      .error { color:#8a1f1f; }
      @media (max-width:920px) {
        .hero-grid, .layout, .points { grid-template-columns:1fr; }
        h1 { max-width:none; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="hero-top">
          <div class="brand">ThumbForge</div>
          <div class="chip">Thumbnail variation factory</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">Built for creators, editors, YouTube teams</div>
            <h1>Turn one source image into three clickable thumbnails.</h1>
            <p class="lead">ThumbForge takes a source image URL and a video brief, then produces three thumbnail variants with different click angles. It is built for channels that need faster thumbnail testing without waiting on fully manual design every time.</p>
            <div class="points">
              <div class="point"><strong>Closer to views</strong><span class="mini">A direct CTR workflow, not generic image generation.</span></div>
              <div class="point"><strong>Real edits</strong><span class="mini">Uses image editing to preserve the creator or subject from the source shot.</span></div>
              <div class="point"><strong>Easy to sell</strong><span class="mini">Package for creators, podcast teams, and media agencies.</span></div>
            </div>
          </div>
          <aside class="pricebox">
            <small>Suggested pricing</small>
            <div class="price">$99<span style="font-size:1rem">/month</span></div>
            <p class="mini" style="color:rgba(251,250,247,0.82)">Charge by thumbnail credits or channel bundles. Upsell weekly packs and title testing. </p>
          </aside>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Thumbnail Pack</h2>
          <p class="sub">Paste a public source image URL and your video angle. ThumbForge will create three thumbnail variants with distinct click psychology.</p>
          <form id="thumbForm">
            <label>
              Source image URL
              <input name="imageUrl" type="url" placeholder="https://..." required />
            </label>
            <label>
              Video brief
              <textarea name="notes" placeholder="Video is about how agency owners can use AI meeting notes to save 5 hours per week. Audience is small agency owners. We want curiosity + authority + time-saving angles..." required></textarea>
            </label>
            <div class="row">
              <button id="submitBtn" type="submit">Generate Pack</button>
              <button id="demoBtn" type="button" class="ghost">Load demo brief</button>
            </div>
            <div class="loading" id="loading">Writing hooks and editing thumbnail variants...</div>
            <div class="error" id="error"></div>
          </form>
        </section>

        <section class="panel">
          <h2>Live Output</h2>
          <p class="sub">One edited thumbnail per hook angle.</p>
          <div id="empty" class="results">
            <div class="card">
              <h3>No pack yet</h3>
              <p class="mini">Generate one to get 3 headline angles and 3 edited thumbnail images.</p>
            </div>
          </div>
          <div id="results" class="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("thumbForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");

      demoBtn.addEventListener("click", () => {
        form.imageUrl.value = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80";
        form.notes.value = "Video is about how agency owners can use AI meeting notes to save 5 hours per week. Audience is small agency owners. We want curiosity, authority, and time-saving click angles with strong thumbnail text.";
      });

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";

        try {
          const response = await fetch("/api/thumb-pack", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });

      function render(data) {
        const variants = (data.variants || []).map((item) => {
          const image = item.imageUrl ? '<img class="ad-image" src="' + escapeHtml(item.imageUrl) + '" alt="Edited thumbnail" />' : '';
          const status = item.statusNote ? '<p class="mini"><strong>Status:</strong> ' + escapeHtml(item.statusNote) + '</p>' : '';
          return '<div class="variant">' +
            '<strong>' + escapeHtml(item.name || "Variant") + '</strong>' +
            '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline || "") + '</p>' +
            '<p class="mini"><strong>Support text:</strong> ' + escapeHtml(item.supportText || "") + '</p>' +
            '<p class="mini"><strong>Edit prompt:</strong> ' + escapeHtml(item.editPrompt || "") + '</p>' +
            status +
            image +
          '</div>';
        }).join("");

        results.innerHTML = '<section class="card">' +
          '<h3>Channel Summary</h3>' +
          '<p class="mini"><strong>Topic:</strong> ' + escapeHtml(data.channelSummary?.topic || "") + '</p>' +
          '<p class="mini"><strong>Audience:</strong> ' + escapeHtml(data.channelSummary?.audience || "") + '</p>' +
          '<p class="mini"><strong>Click angle:</strong> ' + escapeHtml(data.channelSummary?.clickAngle || "") + '</p>' +
          '</section>' +
          '<section class="card">' +
          '<h3>Variants</h3>' +
          (variants || "<p class='mini'>No variants returned.</p>") +
          '</section>' +
          '<section class="card">' +
          '<h3>Testing Notes</h3>' +
          renderList(data.testingNotes) +
          '</section>' +
          '<section class="card">' +
          '<h3>Service Packaging</h3>' +
          '<p class="mini"><strong>Offer:</strong> ' + escapeHtml(data.servicePitch?.offer || "") + '</p>' +
          '<p class="mini"><strong>Price idea:</strong> ' + escapeHtml(data.servicePitch?.priceIdea || "") + '</p>' +
          '<p class="mini"><strong>Upsell:</strong> ' + escapeHtml(data.servicePitch?.upsell || "") + '</p>' +
          '</section>';
      }

      function renderList(items = []) {
        if (!items.length) return "<p class='mini'>No items returned.</p>";
        return "<ol>" + items.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") + "</ol>";
      }

      function escapeHtml(value) {
        return String(value)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/") {
      return new Response(APP_HTML, {
        headers: { "content-type": "text/html; charset=UTF-8" }
      });
    }

    if (request.method === "POST" && url.pathname === "/api/thumb-pack") {
      try {
        const { imageUrl = "", notes = "" } = await request.json();
        if (!imageUrl.trim() || !notes.trim()) {
          return Response.json({ error: "Source image URL and video brief are required." }, { status: 400 });
        }
        if (!env.WUJU_API_KEY) {
          return Response.json({ error: "Missing WUJU_API_KEY secret." }, { status: 500 });
        }

        const pack = await buildPack(env.WUJU_API_KEY, imageUrl.trim(), notes.trim());
        return Response.json(pack);
      } catch (error) {
        return Response.json(
          {
            error: "Could not generate thumbnail pack.",
            detail: error instanceof Error ? error.message : String(error)
          },
          { status: 500 }
        );
      }
    }

    return new Response(`Not found: ${request.method} ${url.pathname}`, { status: 404 });
  }
};

async function buildPack(apiKey, imageUrl, notes) {
  const completion = await fetch("https://wuju.de5.net/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-5.1-codex",
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Build a ThumbForge pack from this video brief:\n\n${notes}` }
      ]
    })
  });

  if (!completion.ok) {
    throw new Error(`Text model failed: ${completion.status} ${await completion.text()}`);
  }

  const textJson = await completion.json();
  const raw = textJson?.choices?.[0]?.message?.content || "{}";
  const parsed = normalizePacket(JSON.parse(jsonrepair(raw)));

  const sourceImage = await fetch(imageUrl);
  if (!sourceImage.ok) {
    throw new Error(`Could not fetch source image: ${sourceImage.status}`);
  }
  const contentType = sourceImage.headers.get("content-type") || "image/jpeg";
  const buffer = await sourceImage.arrayBuffer();

  for (const variant of parsed.variants) {
    const edited = await editImageWithFallback(apiKey, buffer, contentType, variant.editPrompt, imageUrl);
    variant.imageUrl = edited.imageUrl;
    variant.statusNote = edited.statusNote;
  }

  return parsed;
}

async function editImage(apiKey, imageBuffer, contentType, prompt) {
  const form = new FormData();
  form.set("model", "grok-imagine-1.0-edit");
  form.set("prompt", prompt);
  form.set("image", new File([imageBuffer], "thumbnail-source.jpg", { type: contentType }));

  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`
    },
    body: form
  });

  if (!response.ok) {
    throw new Error(`Image edit failed: ${response.status} ${await response.text()}`);
  }

  const json = await response.json();
  const item = json?.data?.[0] || json?.result || {};
  if (item?.url) return item.url;
  if (item?.b64_json) return `data:image/png;base64,${item.b64_json}`;
  if (json?.url) return json.url;
  return "";
}

async function editImageWithFallback(apiKey, imageBuffer, contentType, prompt, originalUrl) {
  let lastError = "";
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const imageUrl = await editImage(apiKey, imageBuffer, contentType, prompt);
      if (imageUrl) {
        return {
          imageUrl,
          statusNote: attempt === 1 ? "Edited successfully" : `Edited successfully after retry ${attempt - 1}`
        };
      }
      lastError = "Empty image URL";
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  return {
    imageUrl: originalUrl,
    statusNote: `Edit timed out upstream, showing original source image. Last error: ${lastError}`
  };
}

function normalizePacket(value) {
  const packet = Array.isArray(value)
    ? value.find((item) => item && typeof item === "object" && !Array.isArray(item)) || {}
    : value;
  const variants = Array.isArray(packet?.variants) ? packet.variants.slice(0, 3) : [];

  return {
    channelSummary: {
      topic: packet?.channelSummary?.topic || "General creator topic",
      audience: packet?.channelSummary?.audience || "Broad online audience",
      clickAngle: packet?.channelSummary?.clickAngle || "Curiosity plus clear payoff"
    },
    variants: (variants.length ? variants : [
      {
        name: "Shock Angle",
        headline: "THIS CHANGED EVERYTHING",
        supportText: "Lead with emotional contrast and one obvious promise.",
        editPrompt: "Transform this source image into a YouTube thumbnail with stronger subject separation, dramatic contrast, bold empty space for headline text, and higher emotional intensity while preserving the original face or object."
      },
      {
        name: "Authority Angle",
        headline: "I TESTED THIS",
        supportText: "Make the creator look credible and in-control.",
        editPrompt: "Transform this source image into a premium authority-style YouTube thumbnail with cleaner composition, stronger eye contact, punchier contrast, and clear text-safe space while preserving the original subject."
      },
      {
        name: "Time-Saving Angle",
        headline: "SAVE 5 HOURS",
        supportText: "Push the practical payoff in one fast visual.",
        editPrompt: "Transform this source image into a practical benefit-driven YouTube thumbnail with sharp contrast, cleaner focal point, bolder gesture or object emphasis, and strong visual urgency while preserving the original subject."
      }
    ]).map((variant) => ({
      ...variant,
      statusNote: variant?.statusNote || ""
    })),
    testingNotes: Array.isArray(packet?.testingNotes) && packet.testingNotes.length ? packet.testingNotes : [
      "Test one curiosity-led headline against one practical payoff headline.",
      "Keep subject framing consistent while changing only the text angle.",
      "Review CTR by variant before redesigning the video packaging."
    ],
    servicePitch: {
      offer: packet?.servicePitch?.offer || "Thumbnail variation factory with real source-image edits",
      priceIdea: packet?.servicePitch?.priceIdea || "$99/month or per-channel thumbnail packs",
      upsell: packet?.servicePitch?.upsell || "Weekly thumbnail refreshes, title testing, and channel packaging audits"
    }
  };
}
