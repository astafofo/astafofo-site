import { domain } from "../config/site";
export default function sitemap() {
  return domain ? [{ url: domain }] : [];
}
