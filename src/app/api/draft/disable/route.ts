import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Leaves preview and returns to the cached, published site. */
export async function GET() {
  const draft = await draftMode();
  draft.disable();
  redirect("/");
}
