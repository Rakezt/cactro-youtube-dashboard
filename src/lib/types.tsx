// lib/types.ts
export interface YouTubeThumbnails {
  default?: { url: string; width?: number; height?: number };
  medium?: { url: string; width?: number; height?: number };
  high?: { url: string; width?: number; height?: number };
}

export interface YouTubeSnippet {
  title: string;
  description?: string;
  thumbnails?: YouTubeThumbnails;
  channelTitle?: string;
  tags?: string[];
}

export interface YouTubeStatistics {
  viewCount?: string;
  likeCount?: string;
  commentCount?: string;
}

export interface YouTubeVideo {
  id?: string;
  snippet: YouTubeSnippet;
  statistics?: YouTubeStatistics;
  contentDetails?: { duration?: string };
}
