import axios from "axios";
import { getHost } from "./host";
import { APIS, UNE } from "./apis";

/** Esta funcion es para actualizar el campo encontrado. */
export const crearUNE = async (data) => {
  return await axios.post(`${getHost()}${APIS}${UNE}`, data, {
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "x-requested-with": "XMLHttpRequest",
    },
  });
};
