import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";

export default async (req: Request, context) => {
  const { id } = context.params;

  if (!id) {
    return Response.json(
      { status: "error", message: "Photo ID is required" },
      { status: 400 }
    );
  }

  const photoStore = getStore("photos");
  const imageStore = getStore("photo-images");

  // Get photo metadata to find image key
  const photo = await photoStore.get(id, { type: "json" }) as { image_url?: string } | null;
  if (photo && photo.image_url) {
    const imageKey = photo.image_url.replace("/api/images/", "");
    await imageStore.delete(imageKey);
  }

  await photoStore.delete(id);

  return Response.json({ status: "success" });
};

export const config: Config = {
  path: "/api/photos/:id",
  method: "DELETE",
};
