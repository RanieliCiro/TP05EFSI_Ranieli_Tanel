import axios from "axios";

const CLAVE_API = "4247e60b";
const URL_BASE = "http://www.omdbapi.com/";

export const buscarPorTitulo = async (titulo, tipo) => {
  const respuesta = await axios.get(URL_BASE, {
    params: {
      apikey: CLAVE_API,
      s: titulo,
      type: tipo,
    },
  });
  return respuesta.data;
};

export const traerDetallePorId = async (idImdb) => {
  const respuesta = await axios.get(URL_BASE, {
    params: {
      apikey: CLAVE_API,
      i: idImdb,
      plot: "full",
    },
  });
  return respuesta.data;
};