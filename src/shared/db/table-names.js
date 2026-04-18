const { getTableName } = require("../../config/database");

const TABLE_NAMES = {
  USERS: getTableName("users"),
  ACCOUNTS: getTableName("accounts"),
  WAREHOUSES: getTableName("warehouses"),
  STOCKS: getTableName("stocks"),
  FARMS: getTableName("farms"),
  RAW_AREAS: getTableName("raw-areas"),
  BOMS: getTableName("boms"),
  PRODUCTIONS: getTableName("productions"),
  TRACES: getTableName("traces"),
  FILES: getTableName("files"),
};

module.exports = TABLE_NAMES;