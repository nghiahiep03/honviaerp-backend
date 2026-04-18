let lotLinks = [];

async function findAll() {
  return lotLinks;
}

async function findById(id) {
  return lotLinks.find((x) => x.id === id) || null;
}

async function findByParentLotCode(parentLotCode) {
  return lotLinks.filter((x) => x.parentLotCode === parentLotCode);
}

async function findByChildLotCode(childLotCode) {
  return lotLinks.filter((x) => x.childLotCode === childLotCode);
}

async function insert(data) {
  lotLinks.push(data);
  return data;
}

module.exports = {
  findAll,
  findById,
  findByParentLotCode,
  findByChildLotCode,
  insert,
};