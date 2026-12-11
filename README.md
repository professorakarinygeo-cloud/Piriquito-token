# Piriquito Token Creator 🪙

Interface estática + Cloudflare Worker de diagnóstico para preparar tokens Stellar e a futura integração de recompensas dos jogos.

## O que já funciona

- Interface responsiva em português, em `index.html`, publicável pelo GitHub Pages ou Cloudflare Pages.
- Campos para nome, código, emissão, descrição e rede.
- Exportação de configuração JSON local.
- Worker com endpoint `GET /health` que informa se `STELLAR_API_KEY` está configurada **sem revelar o segredo**.
- Sem chave privada, API key ou seed no repositório.

## Configurar Cloudflare

1. Conecte este repositório ao Cloudflare Pages para publicar `index.html` (sem comando de build, diretório de saída `/`) ou ative GitHub Pages a partir da raiz do branch main.
2. Para o Worker, use o arquivo `worker/index.js` ou o `wrangler.toml` com Wrangler; configure o secret `STELLAR_API_KEY` em Settings → Variables and Secrets. A chave **não** deve ser inserida no frontend.
3. Informe a URL do Worker no painel de diagnóstico do site.

Se seu projeto Cloudflare já está vinculado ao GitHub, atenção: Pages e Workers têm configurações de deploy diferentes. Adicionar este arquivo não comprova que um Worker foi publicado.

## O que falta para tokens reais

**Ainda não emite criptomoedas.** Um ativo clássico da Stellar Mainnet exige contas emissora/distribuidora ativas, reservas mínimas de XLM (ou um patrocinador), trustline, assinatura segura de transações, controle das chaves, e operações reais de emissão e distribuição. A API OpenZeppelin Channels é para submissão de transações Soroban, não uma API gratuita de criação universal de tokens; não garante financiamento das contas, reservas ou transferências de tokens clássicos.

Não permitiríamos que um visitante solicitasse pagamentos reais só enviando pontuação via navegador: seria necessário autenticação, validação no servidor, proteção contra fraude e limites de recompensa.

## Referências

- [Stellar: emissão de ativos](https://developers.stellar.org/docs/tokens/how-to-issue-an-asset)
- [OpenZeppelin Stellar Channels](https://docs.openzeppelin.com/relayer/guides/stellar-channels-guide)

## Segurança

Nunca exponha `STELLAR_API_KEY`, secret keys ou seeds no GitHub. Uma chave exposta anteriormente deve ser revogada/substituída quando possível. O endpoint de diagnóstico revela apenas a presença do secret, não seu valor.
