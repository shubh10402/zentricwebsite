/**
 * Dev-only tools. The import sits inside a build-time NODE_ENV check, so the
 * production bundle never contains Agentation (it used to ship ~110 KB to visitors).
 */
export default async function DevTools() {
  if (process.env.NODE_ENV === "development") {
    const { Agentation } = await import("agentation");
    return <Agentation />;
  }
  return null;
}
