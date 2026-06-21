// src/lib/upload.ts
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function saveFileLocally(
  file: File,
  folder: string = "uploads"
): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = file.name.split(".").pop();
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const uploadDir = path.join(process.cwd(), "public", folder);
  await mkdir(uploadDir, { recursive: true });

  const filepath = path.join(uploadDir, filename);
  await writeFile(filepath, buffer);

  return `/${folder}/${filename}`;
}

export async function uploadFile(
  file: File,
  folder: string = "uploads"
): Promise<string> {
  return saveFileLocally(file, folder);
}