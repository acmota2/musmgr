import { env } from "$env/dynamic/private";

export function getServerApiUrl(): string {
  const url = env.SERVER_API_URL;
  if (!url) {
    throw new Error("SERVER_API_URL is not set");
  }
  return url;
}

export function getClientApiUrl(): string {
  const url = env.CLIENT_API_URL;
  if (!url) {
    throw new Error("CLIENT_API_URL is not set");
  }
  return url;
}
