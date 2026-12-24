import { handleEditSave } from "../../server/edit/http.js";

export default function handler(req, res) {
  return handleEditSave(req, res);
}
