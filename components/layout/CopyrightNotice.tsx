import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function CopyrightNotice({ template }: { template: string }) {
  const year = await getCurrentYear();
  return template.replace("{year}", String(year));
}
