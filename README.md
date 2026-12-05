# Espião de Anúncios Meta

Favorito (bookmarklet) do Chrome que abre um painel por cima da [Biblioteca de Anúncios da Meta](https://www.facebook.com/ads/library/) e organiza os anúncios da busca:

- **Mais escalados** — índice = dias no ar + 10 pontos por versão extra ("X anúncios usam esse criativo"); inativos valem metade
- **Ordem por data de início** (mais antigos / mais recentes), mais versões, mais dias no ar
- **Formato**: vídeo, imagem, carrossel
- **Categorias por nicho**: infoproduto low ticket, infoproduto médio/high ticket, encapsulados, mercado imobiliário, construtora, clínica de estética, odontologia, concursos, religioso e outras — mais categorias próprias (`Nome: palavra1, palavra2`), salvas no navegador
- **Rolagem automática** até a quantidade escolhida e **exportação em CSV**

## App (index.html) — busca dentro do próprio app

O `index.html` é o app completo: você digita a palavra-chave, o concorrente ou o link da página, e ele busca os anúncios na Biblioteca da Meta pelo [Apify](https://apify.com) (robô `apify/facebook-ads-scraper`), sem abrir o Facebook.

1. Ative o GitHub Pages (Settings → Pages → branch `main`) e abra `https://bruno1id.github.io/espi-o-meta/`.
2. Clique em **⚙ Chave Apify** e cole o seu *Personal API token* do Apify (fica salvo só no navegador, nunca no repositório).
3. Escolha país, status, formato, quantidade e data inicial e clique em **Buscar**.
4. Veja o ranking, filtre por nicho (chips), formato e dias no ar, abra o anúncio para assistir ao vídeo ou ver as imagens, e baixe o CSV.

As últimas 8 buscas ficam salvas no navegador e reabrem sem gastar créditos.

Custo do Apify: cerca de US$ 5,80 por 1.000 anúncios no plano grátis (que vem com US$ 5 de crédito por mês).

## Arquivos

- `index.html` — o app
- `categorias.js` — regras das categorias por nicho e do ticket de infoproduto
- `bookmarklet.html` + `spy.js` — versão alternativa: favorito do Chrome que lê a Biblioteca aberta no navegador

## Favorito (alternativa)

1. Abra `bookmarklet.html` e arraste o botão **🔎 Espião Meta Ads** para a barra de favoritos.
2. Na Biblioteca de Anúncios, escolha Brasil → Todos os anúncios e pesquise.
3. Clique no favorito e depois em **Rolar e escanear**.

O painel lê o que a Biblioteca mostra na tela; se a Meta mudar o layout, o leitor pode precisar de ajuste.
