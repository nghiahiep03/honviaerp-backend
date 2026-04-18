let traceEvents = [];

async function findAll() {
  return traceEvents;
}

async function findById(id) {
  return traceEvents.find((x) => x.id === id) || null;
}

async function findByLotCode(lotCode) {
  return traceEvents.filter((x) => x.lotCode === lotCode);
}

async function findByReferenceCode(referenceCode) {
  return traceEvents.filter((x) => x.referenceCode === referenceCode);
}

async function insert(data) {
  traceEvents.push(data);
  return data;
}

module.exports = {
  findAll,
  findById,
  findByLotCode,
  findByReferenceCode,
  insert,
};