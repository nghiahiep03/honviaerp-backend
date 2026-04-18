import { generateId } from "../utils/id-generator.js";
import { nowIso } from "../utils/date.js";

export const mapTraceEvent = ({
  lot_id,
  event_type,
  module,
  ref_id,
  ref_code = null,
  company_id = null,
  farm_id = null,
  payload = {},
  created_by = "system"
}) => ({
  lot_id,
  event_time: nowIso(),
  event_id: generateId("EVT"),
  event_type,
  module,
  ref_id,
  ref_code,
  company_id,
  farm_id,
  payload,
  created_at: nowIso(),
  created_by
});