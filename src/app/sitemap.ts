import { domain } from "../config/site";
import { work } from "../lib/feed";
export const revalidate = 3600;
export default async function sitemap() {
  return [
    { url: domain },
    ...(await work()).map((p) => ({ url: domain + "/projects/" + p.slug })),
  ];
}
