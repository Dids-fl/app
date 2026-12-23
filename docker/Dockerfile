# Uma receita, três imagens: web (o protótipo), nuvem (cópia criptografada) e prato (código de barras).
# Nada para instalar: os três usam só o Node.
FROM node:26-alpine AS base
ENV NODE_ENV=production HOST=0.0.0.0
WORKDIR /pote
RUN mkdir /dados && chown node:node /dados
USER node

FROM base AS web
COPY docker/web.mjs docker/
COPY prototipo-pote-em-movimento prototipo-pote-em-movimento
EXPOSE 8766
HEALTHCHECK --interval=30s --timeout=3s --start-period=3s CMD wget -qO- http://127.0.0.1:8766/up || exit 1
CMD ["node", "docker/web.mjs"]

FROM base AS nuvem
ENV BANCO=/dados/copias.sqlite
COPY servidor-nuvem servidor-nuvem
VOLUME /dados
EXPOSE 8768
HEALTHCHECK --interval=30s --timeout=3s --start-period=3s CMD wget -qO- http://127.0.0.1:8768/up || exit 1
CMD ["node", "servidor-nuvem/local.mjs"]

FROM base AS prato
COPY servidor-prato servidor-prato
EXPOSE 8767
HEALTHCHECK --interval=30s --timeout=3s --start-period=3s CMD wget -qO- http://127.0.0.1:8767/up || exit 1
CMD ["node", "servidor-prato/local.mjs"]
