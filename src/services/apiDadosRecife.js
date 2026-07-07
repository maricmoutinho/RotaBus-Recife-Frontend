import axios from "axios";

const apiDadosRecife = axios.create({
  baseURL:
    "https://dados.recife.pe.gov.br/api/action/datastore_search",
});

export default apiDadosRecife;