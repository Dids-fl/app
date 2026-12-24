-- contas: só o e-mail. Treinos, refeições e saúde ficam no aparelho e na cópia criptografada
CREATE TABLE IF NOT EXISTS contas (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, em INTEGER NOT NULL);
-- um código por e-mail. codigo é um resumo com segredo, nunca o número
CREATE TABLE IF NOT EXISTS codigos (email TEXT PRIMARY KEY, codigo TEXT NOT NULL, erros INTEGER NOT NULL, expira INTEGER NOT NULL);
-- sessao é o resumo do que o aparelho guarda
CREATE TABLE IF NOT EXISTS sessoes (sessao TEXT PRIMARY KEY, conta TEXT NOT NULL, expira INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessoes_conta ON sessoes (conta);
-- contagem de envios por e-mail, por origem e no total; some no dia seguinte
CREATE TABLE IF NOT EXISTS usos (chave TEXT PRIMARY KEY, dia TEXT NOT NULL, n INTEGER NOT NULL, ult INTEGER NOT NULL);
