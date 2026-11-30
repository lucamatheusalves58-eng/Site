# NEXORA FIT — Academia RayaneBezerra

Site institucional + vitrine de loja virtual, feito em HTML, CSS e JavaScript puro, pronto para GitHub Pages.

## Publicar no GitHub Pages

1. Entre em https://github.com e faça login.
2. Clique em **New repository**.
3. Nome sugerido: `nexora-fit` e marque **Public**.
4. Crie o repositório.
5. Clique em **Add file → Upload files** e envie `index.html`, `style.css`, `script.js` e este `README.md` (ou envie os arquivos extraídos da pasta).
6. Clique em **Commit changes**.
7. No repositório, abra **Settings → Pages**.
8. Em **Build and deployment**, selecione **Deploy from a branch**.
9. Escolha a branch **main** e a pasta **/(root)**; clique em **Save**.
10. Aguarde a publicação. O endereço será parecido com `https://SEU-USUARIO.github.io/nexora-fit/`.

## Personalização obrigatória antes de receber pedidos

Abra `script.js` e altere:

```js
const WHATSAPP_NUMBER = "5588999999999";
```

Substitua pelo WhatsApp real da empresa, com código do país + DDD + número, somente dígitos. Exemplo de formato: `5588991234567`.

Edite também o array `products` no mesmo arquivo para colocar produtos, categorias e preços reais. Os planos exibidos na página são exemplos sem preço definido: confirme os planos, preços, horários, endereço e serviços da academia antes de divulgar.

## O que já funciona

- Layout responsivo para celular e computador.
- Navegação por seções.
- Filtros da vitrine por categoria.
- Carrinho com quantidades e total estimado, salvo no navegador.
- Envio do resumo do pedido pelo WhatsApp.
- Formulário de contato que prepara mensagem no WhatsApp.

## Limitações importantes

GitHub Pages hospeda apenas arquivos estáticos. Este projeto é uma vitrine com carrinho local e encaminhamento para WhatsApp; não é um sistema completo de e-commerce. Não processa cartão/Pix, não confirma pagamentos, não controla estoque entre clientes, não cria contas de alunos e não possui painel administrativo ou banco de dados. Para essas funções, será necessário adicionar um backend seguro e integrar um provedor de pagamento. Nunca coloque senhas, chaves secretas ou dados de cartão no JavaScript público.
