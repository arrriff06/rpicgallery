import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";

export default async () => {
  const store = getStore("photos");
  const { blobs } = await store.list();

  const photos = [];
  for (const blob of blobs) {
    const photo = await store.get(blob.key, { type: "json" });
    if (photo) {
      photos.push(photo);
    }
  }

  // Sort by creation date descending (newest first)
  photos.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  return Response.json(photos);
};

export const config: Config = {
  path: "/api/photos",
  method: "GET",
};
