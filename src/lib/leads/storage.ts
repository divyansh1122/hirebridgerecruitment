import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { AwsClient } from "aws4fetch";
import { signedFetch } from "./aws";

/**
 * Private submission storage.
 *
 * Production: any S3-compatible bucket (Cloudflare R2, AWS S3, DigitalOcean
 * Spaces). The bucket must be PRIVATE; objects are never exposed publicly.
 * Development: falls back to the git-ignored `.data/` folder.
 */

const s3 = (() => {
  const { S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY } = process.env;
  if (!S3_ENDPOINT || !S3_BUCKET || !S3_ACCESS_KEY_ID || !S3_SECRET_ACCESS_KEY) return null;
  return {
    bucketUrl: `${S3_ENDPOINT.replace(/\/$/, "")}/${S3_BUCKET}`,
    client: new AwsClient({
      accessKeyId: S3_ACCESS_KEY_ID,
      secretAccessKey: S3_SECRET_ACCESS_KEY,
      region: process.env.S3_REGION || "auto",
      service: "s3",
    }),
  };
})();

export const storageConfigured = Boolean(s3) || process.env.NODE_ENV !== "production";

/** Store an object privately. Returns the storage key, or null if storage is unavailable. */
export async function putObject(
  key: string,
  body: Uint8Array | string,
  contentType: string,
): Promise<string | null> {
  if (s3) {
    const res = await signedFetch(s3.client, `${s3.bucketUrl}/${key}`, {
      method: "PUT",
      body,
      headers: { "Content-Type": contentType },
    });
    if (!res.ok) throw new Error(`Storage upload failed with status ${res.status}`);
    return key;
  }
  if (process.env.NODE_ENV !== "production") {
    const file = path.join(process.cwd(), ".data", key);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, body);
    return key;
  }
  return null;
}
