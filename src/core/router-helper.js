function getPathname(url = "") {
  return url.split("?")[0];
}

function getIdFromUrl(url = "", basePath = "") {
  const pathname = getPathname(url);

  if (!pathname.startsWith(basePath)) {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);
  return segments[1] || null;
}

function matchRoute(req, method, path) {
  return req.method === method && getPathname(req.url) === path;
}

function matchPrefix(req, method, prefix) {
  return req.method === method && getPathname(req.url).startsWith(prefix);
}

module.exports = {
  getPathname,
  getIdFromUrl,
  matchRoute,
  matchPrefix,
};