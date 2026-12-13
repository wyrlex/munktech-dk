import { cacheLife } from "next/cache";

export interface PlatformHealth {
  ok: boolean;
  latencyMs: number | null;
}

async function probeUrl(url: string, method: "HEAD" | "GET"): Promise<Response> {
  return fetch(url, {
    method,
    redirect: "follow",
    signal: AbortSignal.timeout(4000),
  });
}

export async function getPlatformHealth(url: string): Promise<PlatformHealth> {
  "use cache";
  cacheLife("minutes");

  const start = Date.now();
  try {
    let response = await probeUrl(url, "HEAD");

    if (response.status === 405) {
      response = await probeUrl(url, "GET");
      await response.body?.cancel();
    }

    const latencyMs = Math.max(1, Date.now() - start);
    return {
      ok: response.ok,
      latencyMs,
    };
  } catch {
    return {
      ok: false,
      latencyMs: null,
    };
  }
}
