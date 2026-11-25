import axios from "axios";

export const getAlimentos = () =>
  axios.get("https://ven-catalyst.com/apiDB/apiDB/alimento/");

export const getIndustrial = () =>
  axios.get("https://ven-catalyst.com/apiDB/apiDB/industrial/");

export const getPinturas = () =>
  axios.get("https://ven-catalyst.com/apiDB/apiDB/pintura/");

export const getCalderas = () =>
  axios.get("https://ven-catalyst.com/apiDB/apiDB/calderas/");

export const getAguas = () =>
  axios.get("https://ven-catalyst.com/apiDB/apiDB/agua/");
