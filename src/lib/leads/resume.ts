import "server-only";
import { RESUME_MAX_BYTES } from "@/lib/validation";

/** Verify a resume by its file signature, not just its extension. */
export async function inspectResume(file: File) {
  if (file.size === 0) return { error: "Upload your resume as a PDF or Word file" } as const;
  if (file.size > RESUME_MAX_BYTES) return { error: "Your resume must be 4 MB or smaller" } as const;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const head = Array.from(bytes.slice(0, 8));
  const starts = (sig: number[]) => sig.every((b, i) => head[i] === b);

  if (starts([0x25, 0x50, 0x44, 0x46])) return { bytes, ext: "pdf", type: "application/pdf" } as const;
  if (starts([0x50, 0x4b, 0x03, 0x04]) && file.name.toLowerCase().endsWith(".docx"))
    return {
      bytes,
      ext: "docx",
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    } as const;
  if (starts([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))
    return { bytes, ext: "doc", type: "application/msword" } as const;
  return { error: "Upload a PDF, DOC or DOCX file" } as const;
}
