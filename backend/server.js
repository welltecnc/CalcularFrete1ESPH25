// IMPORANTANDO OS MÓDULOS QUE SERÃO UTILIZADOS NA APLICAÇÃO
const express = require("express");
// CORS- PERMITE QUE O SERVIDOR ACEITE REQUISIÇÕES DE DIFERENTES ORIGENS
const cors = require("cors");

// CRIANDO UMA INSTÂNCIA PARA APLICAÇÃO USER O EXPRESS
const app = express();

//CONFIGURA O EXPRESS PARA ANALISAR REQUISIÇÕES NO CORPO DA PÁGINA NO FORMATO JSON
app.use(express.json());

//HABILITA O CORS PARA TODAS AS ROTAS DA APLIAÇÃO, PERMITIDNO ACESSO A OUTROS DOMINIOS
app.use(cors());

//DEFINE A PORTA QUE O SERVIDORO IRA ESCUTAR
const port = 5001;

//OBJETO QUE FUNCIONA COMO UMA TABELA DE PREÇOS, QUE SERÁ CONSUMIDA PARA SABER O SEUS CUSTOS
const precos = {
  bicicleta: 1.2, //PREÇO POR KM PARA BICICLETA
  moto: 1.5, //PREÇO POR KM PARA MOTO
  drone: 2.5, // PREÇO POR KM PARA DRONE
};
// ROTA DE UMA API DO TIPO POST
//FUNÇÃO CALLBACK QUE LIDA COM A REQUISIÇÃO (req) E A RESPOSTA (res)
app.post("/calcularfrete", (req, res) => {
  // DESESTRUTURA O CORPO DA REQUISIÇÃO PARA PEGAR AS PROPRIEDADES
  const { distancia, tipoTransporte } = req.body;

  //VALIDA A DISTANCIA E O TIPO DE TRANSPORTES  ERRADOS NA REQUISIÇÃO
  if (distancia === undefined || tipoTransporte === undefined) {
    return res
      .status(400)
      .json({ erro: "Distancia e tipo de transporte são obrigatórios" });
  }

  //BUSCA O PREÇO POR KM NO OBJETO "PRECOS " CONVERTENDO O TIPO DE TRANSPORTE PARA MINUSCULO.
  const precoPorKM = precos[tipoTransporte.toLowerCase()];

  if (precoPorKM === undefined) {
    return res.status(400).json({ erro: "Tipo de transporte inválido" });
  }

  // CALCULA O VALOR TOTAL DO FRETE
  const valorTotal = distancia * precoPorKM;
  // envia a resposta como um objeto json, pega somente duas casas decimais.
  res.json({ valorTotal: valorTotal.toFixed(2) });
});

//EXECUTA O SERVIDOR NA PORTA DEFINIDA
app.listen(port, () => {
  console.log("Servidor rodando na porta http://localhost:5001");
});
