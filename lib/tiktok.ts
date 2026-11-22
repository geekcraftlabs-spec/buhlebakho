import saved from "./tiktok-data.json";

export interface TikTokVideo {
  url: string;
  videoId: string;
  title: string;
  author: string;
  cover: string;
  coverW: number;
  coverH: number;
}

// Thumbnails and captions are saved into the project by
// scripts/fetch-tiktok.mjs, so nothing is requested from TikTok while
// the site is running. Re-run that script after changing the video lists
// in lib/data.ts.
const savedById = new Map<string, TikTokVideo>(
  (saved as unknown as TikTokVideo[]).map((v) => [v.videoId, v])
);

export function getTikTokVideo(url: string): TikTokVideo | null {
  const videoId = url.match(/video\/(\d+)/)?.[1];
  if (!videoId) return null;

  return (
    savedById.get(videoId) ?? {
      url,
      videoId,
      title: "",
      author: "kiaramabuza",
      cover: "",
      coverW: 720,
      coverH: 1280,
    }
  );
}

export async function fetchTikTokMetadata(
  url: string
): Promise<TikTokVideo | null> {
  return getTikTokVideo(url);
}

export async function fetchTikTokVideos(
  urls: string[]
): Promise<TikTokVideo[]> {
  return urls
    .map(getTikTokVideo)
    .filter((v): v is TikTokVideo => v !== null);
}