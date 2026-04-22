import data from "@/data/inventory.json";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const item = data.find(i => i.id === id);

  if (!item) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json({ data: item });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  let body;

  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const item = data.find(i => i.id === id);

  if (!item) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  // ❗ Empty body check
  if (
    body.reorder_point === undefined &&
    body.notes === undefined
  ) {
    return Response.json(
      { error: "No valid fields provided" },
      { status: 400 }
    );
  }

  // ❗ Validation
  if (
    body.reorder_point !== undefined &&
    (typeof body.reorder_point !== "number" || body.reorder_point < 0)
  ) {
    return Response.json(
      { error: "Invalid reorder_point" },
      { status: 400 }
    );
  }

  if (
    body.notes !== undefined &&
    typeof body.notes !== "string"
  ) {
    return Response.json(
      { error: "Invalid notes" },
      { status: 400 }
    );
  }

  // ✅ Update
  if (body.reorder_point !== undefined) {
    item.reorder_point = body.reorder_point;
  }

  if (body.notes !== undefined) {
    item.notes = body.notes;
  }

  return Response.json({ data: item });
}