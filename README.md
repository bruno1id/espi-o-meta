# Espião de Anúncios Meta

Favorito (bookmarklet) do Chrome que abre um painel por cima da [Biblioteca de Anúncios da Meta](https://www.facebook.com/ads/library/) e organiza os anúncios da busca:

- **Mais escalados** — índice = dias no ar + 10 pontos por versão extra ("X anúncios usam esse criativo"); inativos valem metade
- **Ordem por data de início** (mais antigos / mais recentes), mais versões, mais dias no ar
- **Formato**: vídeo, imagem, carrossel
- **Categorias por nicho**: infoproduto low ticket, infoproduto médio/high ticket, encapsulados, mercado imobiliário, construtora, clínica de estética, odontologia, concursos, religioso e outras — mais categorias próprias (`Nome: palavra1, palavra2`), salvas no navegador
- **Rolagem automática** até a quantidade escolhida e **exportação em CSV**

## Arquivos

- `index.html` — página de instalação com o botão para arrastar para a barra de favoritos
- `spy.js` — código-fonte do painel (o mesmo que vai dentro do favorito)

## Como usar

1. Abra `index.html` (ou publique com GitHub Pages) e arraste o botão **🔎 Espião Meta Ads** para a barra de favoritos.
2. Na Biblioteca de Anúncios, escolha Brasil → Todos os anúncios e pesquise.
3. Clique no favorito e depois em **Rolar e escanear**.

O painel lê o que a Biblioteca mostra na tela; se a Meta mudar o layout, o leitor pode precisar de ajuste.
