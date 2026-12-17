export async function api(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const response = await fetch(input, init);

  if (!response.ok) {
    throw response;
  }

  return response;
}
