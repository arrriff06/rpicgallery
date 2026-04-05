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

  const store = getStore("photos");
  const existing = await store.get(id, { type: "json" });

  if (!existing) {
    return Response.json(
      { status: "error", message: "Photo not found" },
      { status: 404 }
    );
  }

  const formData = await req.formData();
  const title = formData.get("title") as string;

  if (!title) {
    return Response.json(
      { status: "error", message: "Title is required" },
      { status: 400 }
    );
  }

  const updated = { ...existing, title };
  await store.setJSON(id, updated);

  return Response.json({ status: "success", photo: updated });
};

export const config: Config = {
  path: "/api/photos/:id",
  method: "PUT",
};
