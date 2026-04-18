const service = require("./trace.service");
const { requireAuth } = require("../../middleware/auth.middleware");
const { success, fail, notFound } = require("../../core/response");
const HTTP_STATUS = require("../../core/http-status");

function getQuery(url, key) {
  const urlObj = new URL(url, "http://localhost");
  return urlObj.searchParams.get(key);
}

async function traceController(req, res) {
  try {
    if (req.method === "GET" && req.url.startsWith("/trace/raw-lot")) {
      requireAuth(req);

      const rawLotCode = getQuery(req.url, "rawLotCode");
      const data = await service.traceByRawLotCode(rawLotCode);
      return success(res, data, "Trace raw lot");
    }

    if (req.method === "GET" && req.url.startsWith("/trace/fg-lot")) {
      requireAuth(req);

      const fgLotCode = getQuery(req.url, "fgLotCode");
      const data = await service.traceByFgLotCode(fgLotCode);
      return success(res, data, "Trace fg lot");
    }

    if (req.method === "GET" && req.url.startsWith("/trace/timeline")) {
      requireAuth(req);

      const lotCode = getQuery(req.url, "lotCode");
      const data = await service.getTraceTimeline(lotCode);
      return success(res, data, "Trace timeline");
    }

    if (req.method === "GET" && req.url.startsWith("/trace/lineage")) {
      requireAuth(req);

      const lotCode = getQuery(req.url, "lotCode");
      const data = await service.getLotLineage(lotCode);
      return success(res, data, "Trace lineage");
    }

    return false;
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      return notFound(res, error.message);
    }

    return fail(res, error.message, error.statusCode || 500);
  }
}

module.exports = traceController;