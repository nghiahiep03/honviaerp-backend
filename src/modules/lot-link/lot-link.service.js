const { randomUUID } = require("crypto");
const repository = require("./lot-link.repository");
const { logEvent } = require("./lot-link.events");
const { NotFoundError, BadRequestError } = require("../../core/app-errors");

async function getAllLotLinks() {
  return repository.findAll();
}

async function getLotLinkById(id) {
  const link = await repository.findById(id);

  if (!link) {
    throw new NotFoundError("Lot link not found");
  }

  return link;
}

async function createLotLink(data) {
  if (data.parentLotCode === data.childLotCode) {
    throw new BadRequestError("Parent lot code and child lot code must be different");
  }

  const lotLink = {
    id: randomUUID(),
    parentLotCode: data.parentLotCode,
    childLotCode: data.childLotCode,
    linkType: data.linkType,
    referenceCode: data.referenceCode || "",
    consumeQuantity:
      data.consumeQuantity !== undefined ? Number(data.consumeQuantity) : null,
    outputQuantity:
      data.outputQuantity !== undefined ? Number(data.outputQuantity) : null,
    note: data.note || "",
    createdAt: new Date().toISOString(),
  };

  await repository.insert(lotLink);

  logEvent("LOT_LINK_CREATED", lotLink);

  return lotLink;
}

module.exports = {
  getAllLotLinks,
  getLotLinkById,
  createLotLink,
};