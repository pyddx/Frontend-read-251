interface Platform {
  id: string,
  name: string
}

type PlatformInput = Omit<Platform, "id">;

export type { Platform, PlatformInput };
