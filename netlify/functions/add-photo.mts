import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";

export default async (req: Request) => {
  const formData = await req.formData();
  const title = formData.get("title") as string;
  const image = formData.get("image") as File | null;

  if (!title || !image) {
    return Response.json(
      { status: "error", message: "Title and image are required" },
      { status: 400 }
    );
  }

  const photoStore = getStore("photos");
  const imageStore = getStore("photo-images");

  const id = `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ext = image.name.split(".").pop() || "jpg";
  const imageKey = `${id}.${ext}`;

  // Store the image binary
  const imageBuffer = await image.arrayBuffer();
  await imageStore.set(imageKey, imageBuffer, {
    metadata: { contentType: image.type },
  });

  // Store photo metadata
  const photoData = {
    id,
    title,
    image_url: `/api/images/${imageKey}`,
    createdAt: Date.now(),
  };
  await photoStore.setJSON(id, photoData);

  return Response.json({ status: "success", photo: photoData });
};

export const config: Config = {
  path: "/api/photos",
  method: "POST",
};
