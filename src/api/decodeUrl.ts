/**
 * Miruro stream types.
 *
 * These are populated by the Miruro episode-page parser.
 */
export interface MiruroStream {
  url: string;
  quality?: string;
  format?: string;
  server?: string;
  type?: "sub" | "dub" | "ssub";
  referer?: string;
  origin?: string;
}

/**
 * Existing player link format.
 */
export interface PlayerUrl {
  link: string;
  resolution: string;
  hls?: boolean;
  mp4?: boolean;
  sourceName?: string;
}

/**
 * Converts a quality string into a consistent format.
 */
function normalizeQuality(quality?: string): string {
  if (!quality) return "unknown";

  const value = quality.toLowerCase().trim();

  if (value.includes("1080")) return "1080p";
  if (value.includes("720")) return "720p";
  if (value.includes("480")) return "480p";
  if (value.includes("360")) return "360p";
  if (value.includes("2160")) return "2160p";

  return quality;
}

/**
 * Checks whether a stream is an HLS or MP4 stream.
 */
function getStreamFormat(stream: MiruroStream): "hls" | "mp4" | "unknown" {
  const format = stream.format?.toLowerCase() ?? "";
  const url = stream.url.toLowerCase();

  if (format.includes("hls") || url.includes(".m3u8")) {
    return "hls";
  }

  if (format.includes("mp4") || url.includes(".mp4")) {
    return "mp4";
  }

  return "unknown";
}

/**
 * Converts Miruro streams into links understood by the player.
 *
 * This function does not decrypt URLs or fetch AllAnime endpoints.
 */
export function convertMiruroStreamsToPlayerLinks(
  streams: MiruroStream[],
): PlayerUrl[] {
  const results: PlayerUrl[] = [];

  for (const stream of streams) {
    if (!stream.url || !stream.url.trim()) continue;

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(stream.url);
    } catch {
      continue;
    }

    if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
      continue;
    }

    const format = getStreamFormat(stream);

    results.push({
      link: parsedUrl.toString(),
      resolution: normalizeQuality(stream.quality),
      hls: format === "hls",
      mp4: format === "mp4",
      sourceName: stream.server ?? "Miruro",
    });
  }

  // Prefer HLS streams, then higher resolutions.
  return results.sort((a, b) => {
    if (a.hls && !b.hls) return -1;
    if (!a.hls && b.hls) return 1;

    const qualityValue = (value: string) => Number.parseInt(value, 10) || 0;

    return qualityValue(b.resolution) - qualityValue(a.resolution);
  });
}
