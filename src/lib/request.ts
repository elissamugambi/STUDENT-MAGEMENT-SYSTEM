export async function parseJson<T = any>(request: Request): Promise<T> {
  const rawBody = await request.text();

  if (!rawBody) {
    throw new SyntaxError('Request body is empty');
  }

  try {
    return JSON.parse(rawBody) as T;
  } catch (error) {
    throw new SyntaxError('Invalid JSON body');
  }
}
