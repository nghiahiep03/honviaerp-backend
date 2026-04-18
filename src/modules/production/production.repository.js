const productions = [];

async function getAll() {
  return productions;
}

async function getById(id) {
  return productions.find((x) => x.id === id) || null;
}

async function getByCode(productionCode) {
  return productions.find((x) => x.productionCode === productionCode) || null;
}

async function insert(record) {
  productions.push(record);
  return record;
}

async function updateById(id, patch) {
  const index = productions.findIndex((x) => x.id === id);
  if (index === -1) return null;

  productions[index] = {
    ...productions[index],
    ...patch,
  };

  return productions[index];
}

async function findBySourceLotCode(sourceLotCode) {
  return productions.filter((x) => x.sourceLotCode === sourceLotCode);
}

async function findByFgLotCode(fgLotCode) {
  return productions.filter((x) => x.fgLotCode === fgLotCode);
}

async function findByReferenceLotCode(lotCode) {
  return productions.filter(
    (x) => x.sourceLotCode === lotCode || x.fgLotCode === lotCode
  );
}

async function findByStatus(status) {
  return productions.filter((x) => x.status === status);
}

async function removeById(id) {
  const index = productions.findIndex((x) => x.id === id);
  if (index === -1) return null;

  const deleted = productions[index];
  productions.splice(index, 1);
  return deleted;
}

module.exports = {
  getAll,
  getById,
  getByCode,
  insert,
  updateById,
  findBySourceLotCode,
  findByFgLotCode,
  findByReferenceLotCode,
  findByStatus,
  removeById,
};