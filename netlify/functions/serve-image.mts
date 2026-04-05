import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";

export default async (req: Request, context) => {
  const { key } = context.params;

  if (!key) {
    return new Response("Image key is required", { status: 400 });
  }

  const imageStore = getStore("photo-images");
  const result = await imageStore.getWithMetadata(key, { type: "arrayBuffer" });

  if (!result) {
    return new Response("Image not found", { status: 404 });
  }

  const contentType = result.metadata?.contentType || "image/jpeg";

  return new Response(result.data, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};

export const config: Config = {
  path: "/api/images/:key",
  method: "GET",
};
