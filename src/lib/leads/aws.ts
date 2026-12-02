import "server-only";
import type { AwsClient } from "aws4fetch";

/**
 * Sign a request with aws4fetch, then send the original bytes ourselves.
 * Passing aws4fetch's Request straight to fetch turns the body into a stream,
 * which S3 rejects (no Content-Length, chunked transfer).
 */
export async function signedFetch(
  client: AwsClient,
  url: string,
  init: { method: string; body: Uint8Array | string; headers?: Record<string, string> },
) {
  const signed = await client.sign(url, { method: init.method, body: init.body as BodyInit, headers: init.headers });
  return fetch(url, { method: init.method, headers: signed.headers, body: init.body as BodyInit });
}
