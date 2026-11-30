import QRCode from "qrcode";

/** PNG з QR на /menu/info — для показу на екрані телефона. */
export async function GET(req: Request) {
  const url = `${new URL(req.url).origin}/menu/info`;
  const png = await QRCode.toBuffer(url, { type: "png", margin: 2, width: 900 });
  return new Response(new Uint8Array(png), { headers: { "content-type": "image/png", "cache-control": "public, max-age=3600" } });
}
