import { TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./dynamodb.client.js";

export const transactWrite = async (TransactItems = []) => {
  return ddb.send(
    new TransactWriteCommand({
      TransactItems
    })
  );
};