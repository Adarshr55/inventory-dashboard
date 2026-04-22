import { getItems } from "@/lib/utils";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

    const category = searchParams.get("category");
     const status = searchParams.get("status");
    const search = searchParams.get("search");
  if (
    status &&
    !["in_stock", "low_stock", "out_of_stock"].includes(status)
  ) {
    return Response.json({ error: "Invalid status" }, { status: 400 });
  }

  const filters = { category, status, search };
  const result = getItems(filters);

  return Response.json(result);
}