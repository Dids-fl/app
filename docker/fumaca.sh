#!/bin/sh
# confere se os três serviços do Docker respondem como deveriam
set -eu
for p in 8766 8767 8768; do test "$(curl -fsS http://127.0.0.1:$p/up)" = ok; done
curl -fsS http://127.0.0.1:8766/ | grep -q "Cada treino enche o pote"
curl -fsSI http://127.0.0.1:8766/ | grep -qi "content-security-policy"
test "$(curl -s -o /dev/null -w '%{http_code}' --path-as-is http://127.0.0.1:8766/../compose.yml)" = 404
ID=$(printf 'a%.0s' $(seq 32)); PROVA=$(printf 'b%.0s' $(seq 64)); O="Origin: http://127.0.0.1:8766"
curl -s -X POST -H "$O" -d "{\"id\":\"$ID\",\"prova\":\"$PROVA\"}" http://127.0.0.1:8768/apagar >/dev/null
curl -fsS -X POST -H "$O" -d "{\"id\":\"$ID\",\"prova\":\"$PROVA\",\"base\":0,\"dados\":\"1.0.QUJD\"}" http://127.0.0.1:8768/guardar | grep -q '"versao":1'
curl -fsS -X POST -H "$O" -d "{\"id\":\"$ID\",\"prova\":\"$PROVA\"}" http://127.0.0.1:8768/ler | grep -q QUJD
test "$(curl -s -o /dev/null -w '%{http_code}' -X POST -H 'Origin: https://outro.site' -d '{}' http://127.0.0.1:8768/ler)" = 403
echo "tudo respondeu"
