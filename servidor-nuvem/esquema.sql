CREATE TABLE IF NOT EXISTS copias (id TEXT PRIMARY KEY, prova TEXT NOT NULL, versao INTEGER NOT NULL, dados TEXT NOT NULL, em INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS novas (dia TEXT PRIMARY KEY, n INTEGER NOT NULL);
-- resumo que o aluno autorizou o personal a ver. leitura e dono são resumos das provas, nunca as provas
CREATE TABLE IF NOT EXISTS acompanha (id TEXT PRIMARY KEY, leitura TEXT NOT NULL, dono TEXT NOT NULL, dados TEXT NOT NULL, em INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS acompanha_em ON acompanha (em);
