import { handleEditLogin } from "../../server/edit/http.js";

export default function handler(req, res) {
  return handleEditLogin(req, res);
}
