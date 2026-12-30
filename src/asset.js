// Resolve a path from /public against the base URL the site is served from.
const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");

export default asset;
