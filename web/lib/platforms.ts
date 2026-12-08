/**
 * The platform module pattern — each social platform is a module
 * behind one interface. Adding a platform = adding a module that
 * implements `PostPlatform`. The social studio routes call the
 * interface, never the module directly — the extensible seam.
 */

export type PlatformId =
  | "meta_fb"
  | "meta_ig"
  | "meta_threads"
  | "pinterest"
  | "linkedin"
  | "tiktok";

export interface SocialPost {
  platform: PlatformId;
  content: string;
  assetUrls: string[];
  destinationUrl?: string;
  scheduledFor?: string;
}

export interface PostResult {
  ok: boolean;
  platformPostId?: string;
  error?: string;
}

/** The interface every platform module implements. */
export interface PostPlatform {
  readonly platform: PlatformId;
  readonly displayName: string;

  /** Publish a post immediately. */
  post(post: SocialPost): Promise<PostResult>;

  /** Delete a published post (if the platform supports it). */
  delete(platformPostId: string): Promise<{ ok: boolean; error?: string }>;

  /** Pull engagement metrics for a published post. */
  metrics(platformPostId: string): Promise<Record<string, number>>;
}

/** The registry — the social studio routes look up modules here. */
const registry = new Map<PlatformId, PostPlatform>();

export function registerPlatform(module: PostPlatform): void {
  registry.set(module.platform, module);
}

export function getPlatform(id: PlatformId): PostPlatform | undefined {
  return registry.get(id);
}

export function connectedPlatforms(): PlatformId[] {
  return [...registry.keys()];
}
