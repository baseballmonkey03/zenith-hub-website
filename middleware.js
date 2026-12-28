
export default function middleware(request) {
  const userAgent = request.headers.get("user-agent") || "";

  if (
    userAgent.includes("Roblox") ||
    userAgent.includes(" roblox")
  ) {
    return Response.redirect(
      new URL("/api/loader?source=root", request.url),
      307
    );
  }

  return;
}

export const config = {
  matcher: "/"
};
