// Validação de ENTRADA (formato/obrigatoriedade). Em caso de erro, responda
// `res.status(400).json({ erros: [...] })` e NÃO chame next().
//
// Núcleo:
//   validarLocal  — nome e cidade obrigatórios.
//   validarEvento — titulo obrigatório; data no formato AAAA-MM-DD; vagas inteiro > 0;
//                   localId inteiro válido.
// Bônus:
//   validarParticipante — nome obrigatório; email com formato válido.
//   validarInscricao    — participanteId e eventoId inteiros válidos.

export function validarLocal(req, res, next) {
  // TODO: validar req.body.{nome, cidade}
  const { nome, cidade} = req.body ?? {};
  const erros = [];

  if (typeof nome !== "string") {
    erros.push("O nome é obrigatório");
  }

  if (typeof cidade !== "string") {
    erros.push("A cidade é obrigatória");
  }

  next();
}

export function validarEvento(req, res, next) {
  // TODO: validar req.body.{titulo, data, vagas, localId}
  const { titulo, data, vagas, localId} = req.body ?? {};
  const erros = [];

  if (typeof titulo !== "string") {
    erros.push("O titulo é obrigatório");
  }

  if (typeof data !== "string") {
    erros.push("A data é obrigatória");
  }

  if(!Number.isInteger(vagas) || vagas <= 0) {
    erros.push("vagas deve ser inteiro > 0");
  }

  if(!Number.isInteger(localId) || localId < 1) {
    erros.push("localId inválido");
  }
  
  next();
}

// ── BÔNUS ──
export function validarParticipante(req, res, next) {
  // TODO: validar req.body.{nome, email}
  next();
}

export function validarInscricao(req, res, next) {
  // TODO: validar req.body.{participanteId, eventoId}
  next();
}
