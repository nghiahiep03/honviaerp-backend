function buildKeyConditionExpression(conditions = {}) {
  const entries = Object.entries(conditions).filter(([, value]) => value !== undefined);

  if (!entries.length) {
    return {
      KeyConditionExpression: "",
      ExpressionAttributeNames: {},
      ExpressionAttributeValues: {},
    };
  }

  const expressions = [];
  const ExpressionAttributeNames = {};
  const ExpressionAttributeValues = {};

  entries.forEach(([key, value], index) => {
    const nameKey = `#k${index}`;
    const valueKey = `:v${index}`;

    expressions.push(`${nameKey} = ${valueKey}`);
    ExpressionAttributeNames[nameKey] = key;
    ExpressionAttributeValues[valueKey] = value;
  });

  return {
    KeyConditionExpression: expressions.join(" AND "),
    ExpressionAttributeNames,
    ExpressionAttributeValues,
  };
}

function buildFilterExpression(filters = {}) {
  const entries = Object.entries(filters).filter(([, value]) => value !== undefined);

  if (!entries.length) {
    return {
      FilterExpression: "",
      ExpressionAttributeNames: {},
      ExpressionAttributeValues: {},
    };
  }

  const expressions = [];
  const ExpressionAttributeNames = {};
  const ExpressionAttributeValues = {};

  entries.forEach(([key, value], index) => {
    const nameKey = `#f${index}`;
    const valueKey = `:fv${index}`;

    expressions.push(`${nameKey} = ${valueKey}`);
    ExpressionAttributeNames[nameKey] = key;
    ExpressionAttributeValues[valueKey] = value;
  });

  return {
    FilterExpression: expressions.join(" AND "),
    ExpressionAttributeNames,
    ExpressionAttributeValues,
  };
}

function buildUpdateExpression(payload = {}) {
  const entries = Object.entries(payload).filter(([, value]) => value !== undefined);

  if (!entries.length) {
    return {
      UpdateExpression: "",
      ExpressionAttributeNames: {},
      ExpressionAttributeValues: {},
    };
  }

  const sets = [];
  const ExpressionAttributeNames = {};
  const ExpressionAttributeValues = {};

  entries.forEach(([key, value], index) => {
    const nameKey = `#u${index}`;
    const valueKey = `:uv${index}`;

    sets.push(`${nameKey} = ${valueKey}`);
    ExpressionAttributeNames[nameKey] = key;
    ExpressionAttributeValues[valueKey] = value;
  });

  return {
    UpdateExpression: `SET ${sets.join(", ")}`,
    ExpressionAttributeNames,
    ExpressionAttributeValues,
  };
}

module.exports = {
  buildKeyConditionExpression,
  buildFilterExpression,
  buildUpdateExpression,
};