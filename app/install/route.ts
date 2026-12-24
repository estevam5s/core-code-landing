import { NextRequest, NextResponse } from "next/server";
import { registerCurlDownload } from "@/lib/curl-downloads";
import { INSTALL_SCRIPT_URL } from "@/lib/install-command";

export async function GET(req: NextRequest) {
  try {
    const error = await registerCurlDownload(req);

    if (error) {
      console.error("install route tracking error:", error);
    }

    return NextResponse.redirect(INSTALL_SCRIPT_URL, 307);
  } catch (error) {
    console.error("install route error:", error);
    return NextResponse.redirect(INSTALL_SCRIPT_URL, 307);
  }
}
