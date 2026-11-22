export async function GET() {
  return new Response("f20fba6a98877656279f938c6d9981a3", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
