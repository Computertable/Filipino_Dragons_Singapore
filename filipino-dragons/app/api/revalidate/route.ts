import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    if (!secret) {
      return new NextResponse("Missing SANITY_REVALIDATE_SECRET", {
        status: 500,
      });
    }

    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      req,
      secret
    );

    if (!isValidSignature) {
      return new NextResponse("Invalid webhook signature", { status: 401 });
    }

    // Revalidate all public pages so edits, additions, or deletions appear immediately
    revalidatePath("/", "layout");
    revalidatePath("/about");
    revalidatePath("/ibm");

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      type: body?._type ?? null,
    });
  } catch (err) {
    console.error("Sanity revalidation error:", err);
    return new NextResponse("Error revalidating", { status: 500 });
  }
}
