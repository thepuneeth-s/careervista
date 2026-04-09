export function tokenize(text: string) {
  return text.toLowerCase().match(/[a-z0-9#+.]+/g) ?? [];
}

export function cosineSimilarity(left: string, right: string) {
  const leftTokens = tokenize(left);
  const rightTokens = tokenize(right);
  const counts = new Map<string, [number, number]>();

  for (const token of leftTokens) {
    const current = counts.get(token) ?? [0, 0];
    current[0] += 1;
    counts.set(token, current);
  }

  for (const token of rightTokens) {
    const current = counts.get(token) ?? [0, 0];
    current[1] += 1;
    counts.set(token, current);
  }

  let dot = 0;
  let leftMagnitude = 0;
  let rightMagnitude = 0;

  for (const [, [leftCount, rightCount]] of counts) {
    dot += leftCount * rightCount;
    leftMagnitude += leftCount * leftCount;
    rightMagnitude += rightCount * rightCount;
  }

  if (!leftMagnitude || !rightMagnitude) return 0;
  return dot / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
}