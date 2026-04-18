async function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    const methodsWithBody = ["POST", "PUT", "PATCH"];

    if (!methodsWithBody.includes(req.method)) {
      req.body = null;
      return resolve(null);
    }

    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      if (!body || body.trim() === "") {
        req.body = {};
        return resolve({});
      }

      try {
        const parsed = JSON.parse(body);
        req.body = parsed;
        resolve(parsed);
      } catch (error) {
        reject(new Error("Invalid JSON body"));
      }
    });

    req.on("error", (error) => {
      reject(error);
    });
  });
}

function validate(validatorFn, data) {
  if (typeof validatorFn !== "function") return null;
  return validatorFn(data);
}

module.exports = {
  parseJsonBody,
  validate,
};