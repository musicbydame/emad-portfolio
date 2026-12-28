const files = new Map<string, [repo: string, file: (version: string) => string]>([
  ["simmer", ["musicbydame/simmer", () => "Simmer.zip"]],
  ["syncopate", ["musicbydame/syncopate", (v) => `Syncopate-v${v}-macOS-arm64-unsigned.zip`]],
  ["chained-up-audio", ["musicbydame/chained-up-audio-plugins", (v) => `ChainedUpAudioHub-v${v}-macOS-unsigned.zip`]],
  ["kenning-mac", ["bubb4rd/kenning", (v) => `Kenning_${v}_universal.dmg`]],
  ["kenning-windows", ["bubb4rd/kenning", (v) => `Kenning_${v}_x64-setup.exe`]],
]);

export async function GET(_request: Request, { params }: { params: Promise<{ app: string }> }) {
  const entry = files.get((await params).app);
  if (!entry) return new Response("Unknown download", { status: 404 });
  const [repo, file] = entry;
  // The "latest" page redirects to the newest tag; unlike the GitHub API it has no hourly limit per IP.
  const latest = await fetch(`https://github.com/${repo}/releases/latest`, {
    method: "HEAD",
    redirect: "manual",
    cache: "no-store",
  }).catch(() => null);
  const version = latest?.headers.get("location")?.match(/\/tag\/v([\w.-]+)$/)?.[1];
  if (!version) return new Response("This download is unavailable right now. Please try again shortly.", { status: 502 });
  return Response.redirect(`https://github.com/${repo}/releases/download/v${version}/${file(version)}`, 302);
}
