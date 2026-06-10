import { Client } from "@langchain/langgraph-sdk";
import { getAuthToken } from "@/lib/api-key";

export function createClient(
  apiUrl: string,
  apiKey: string | undefined,
  authScheme: string | undefined,
) {
  const authToken = getAuthToken();
  return new Client({
    apiKey,
    apiUrl,
    defaultHeaders: {
      ...(authScheme && { "X-Auth-Scheme": authScheme }),
      ...(authToken && { Authorization: `Bearer ${authToken}` }),
    },
  });
}
