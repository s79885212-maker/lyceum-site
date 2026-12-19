import { getUser } from "@/lib/admin/auth";
import { savePhoto } from "@/lib/admin/photos";

const MAX = 4 * 1024 * 1024;

// Surat yuklash: brauzer uni oldindan kichraytirib, JPEG qilib yuboradi
export async function POST(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || new URL(origin).host !== host) return Response.json({ error: "Ruxsat yoʻq" }, { status: 403 });
  if (!(await getUser())) return Response.json({ error: "Seans tugagan. Qaytadan kiring." }, { status: 401 });

  if (Number(request.headers.get("content-length")) > MAX) return Response.json({ error: "Surat juda katta" }, { status: 413 });
  const buffer = Buffer.from(await request.arrayBuffer());
  if (buffer.length > MAX) return Response.json({ error: "Surat juda katta" }, { status: 413 });
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) return Response.json({ error: "Bu surat fayli emas" }, { status: 415 });

  try {
    return Response.json({ src: await savePhoto(buffer) });
  } catch (e) {
    console.error("upload", e);
    return Response.json({ error: "Surat saqlanmadi. Birozdan keyin qayta urinib koʻring." }, { status: 500 });
  }
}
