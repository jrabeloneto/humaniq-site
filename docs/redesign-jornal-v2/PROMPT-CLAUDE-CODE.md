# Humaniq · Redesign "Jornal v2": implementar e publicar

Você vai reconstruir o site da Humaniq (este repositório, `humaniq-site`) com o novo design aprovado, chamado **Jornal v2**, e publicar em produção na Vercel.

O design aprovado está em dois arquivos de referência nesta pasta:

- `docs/redesign-jornal-v2/home.reference.html`: a página inicial completa.
- `docs/redesign-jornal-v2/fotos.reference.html`: a página de galeria de fotos.

Esses arquivos são mockups num formato de componente próprio (`<x-dc>`, `<sc-for>`, `<sc-if>`, `{{hole}}` e uma classe `Component` com `renderVals()`). **Não copie esse formato.** Use os arquivos como fonte da verdade para **layout, estilos inline, textos e dados**. Todo o conteúdo (frentes, equipe, clientes, fotos, diferenciais) está nos objetos dentro de `renderVals()`, já com o texto final aprovado pelo cliente. Converta tudo para componentes React/Next idiomáticos deste projeto.

Todas as imagens já estão em `public/` com os caminhos que aparecem nos arquivos de referência.

---

## 1. Stack e regras gerais

- Mantenha Next.js 16 (App Router), React 19, TypeScript e Tailwind v4, que já estão no projeto.
- **Fonte única: Schibsted Grotesk** via `next/font/google` (pesos 400, 500, 600, 700, 800, 900 e itálico 400). Remova Archivo, Hanken Grotesk e Geist do projeto. Não use nenhuma outra fonte.
- Coloque todo o conteúdo em `lib/site.ts`, reescrito com a nova estrutura de dados (veja a seção 4). Os componentes só leem de lá.
- **Remova `lucide-react`** e qualquer ícone. Nenhum ícone no site.
- **Remova** a seção de depoimentos fictícios, se ainda existir no código, e os números sem fonte, como "+31% de produtividade".
- Pode remover `lenis` e o smooth scroll. Use rolagem nativa do navegador.

### Proibido no design (o cliente e o designer rejeitam explicitamente)

- Gradientes, drop shadows, glassmorphism, orbs radiais, dot grids, brilhos.
- Cantos arredondados: **border-radius 0 em tudo**, inclusive fotos e botões.
- Fundo branco puro (`#FFFFFF`). O fundo é sempre o papel `#EFECE4`.
- Cores neon, pastel ou roxo com preto.
- Ícones, setas (→), emojis, bullets com checkmark.
- Travessões (— e –) em qualquer texto.
- Feature cards enfileirados, bento grids, faixa colorida no topo ou à esquerda de cards.
- **Animações de hover**: nada de transition, transform, scale ou fade no hover. As trocas de estado são instantâneas. Pode haver, no máximo, um fade-in sutil das seções ao rolar, mas o preferível é não ter animação nenhuma.

### Tokens

| Token | Valor | Uso |
|---|---|---|
| papel | `#EFECE4` | fundo de tudo |
| tinta | `#15151A` | texto e fios grossos |
| azul | `#00008E` | cor da marca: título "Humaniq", números, botões, destaques |
| fio | `#B9B4A6` | linhas finas divisórias |
| cinza | `#5A5648` | legendas e cargos |

Fios: 3px tinta para abrir seção, 1px tinta para subdivisões e 1px `#B9B4A6` entre itens. O conteúdo fica num container com `max-width: 1320px` e padding lateral de 56px (24px no celular).

---

## 2. Página inicial `/` (siga `home.reference.html` na ordem)

1. **Barra superior**: "Manaus, Amazonas · humaniq.net.br" à esquerda e a navegação à direita (Quem somos, Frentes, Expediente, Carreiras, Contato), com âncoras para as seções.
2. **Cabeçalho de jornal**: a palavra "Humaniq" enorme em azul, peso 900, centralizada. Abaixo, uma faixa entre um fio de 3px e outro de 1px: "Consultoria de RH · Gestão de pessoas · Desenvolvimento humano · Segurança jurídica · Há mais de 18 anos".
3. **Manchete (hero)**:
   - Foto `/hero-marcela.jpg` em 3:2, ocupando 2/3 da largura, com legenda em itálico.
   - Na coluna da direita: "Expertise com mais de 18 anos em gestão de pessoas", o texto do hero, o botão **"Solicite uma proposta"** (`mailto:marcela.viana@humaniq.net.br`) e os números "18+ anos em gestão de pessoas" e "9 áreas de atuação".
4. **Quem somos**:
   - A capitular "A" em azul, o texto de abertura grande e os 3 parágrafos em uma coluna ao lado.
   - Depois, a citação "Mais do que uma consultoria de RH, somos parceiros estratégicos na transformação de pessoas e negócios." entre fios.
   - Por último, a foto `/quem-somos-escritorio.jpg` em 21:8, com legenda.
5. **Missão, visão e valores**:
   - Três abas: Missão, Visão, Valores. A aba ativa fica com fundo tinta e texto papel.
   - Cada aba mostra seu texto (veja os textos na referência). Valores é uma lista com Humanização, Flexibilidade, Resultados, Excelência e Ética.
   - Ao lado, a foto `/foto-cuidar.jpg` em 3:2.
   - Use `<button>` reais, com `aria-selected` e `role="tab"`.
6. **Por que escolher a Humaniq?**: a frase de introdução e os 6 diferenciais numerados, em 2 colunas separadas por fios. **Não use cards.**
7. **9 frentes de atuação**: interativo.
   - Uma grade 3×3 com só **número e nome** de cada frente, separada por fios de 1px.
   - A frente selecionada fica com fundo azul e texto papel.
   - Abaixo da grade aparece o detalhe da frente escolhida. À esquerda: o rótulo "Frente 0X", o nome, a introdução, "Nosso diferencial" (se houver), "Nossa metodologia" (se houver), a frase de fechamento em azul (se houver) e o botão "Solicite uma proposta". À direita: um ou mais blocos de lista numerada (01, 02…), cada um com seu título.
   - A frente 03 tem 3 blocos.
   - Guarde a frente selecionada no hash da URL (`#frente-03`) para dar para compartilhar o link.
8. **Perfis (liderança)**:
   - Marcela Viana e Suziany Melo Duarte lado a lado, separadas por um fio vertical.
   - Cada uma tem foto **colorida** de 290×362, nome, cargo em azul e bio.
9. **Na imprensa**:
   - 4 fotos em 4:3 com legenda: `/midia/m03.jpg`, `/midia/m01.jpg`, `/midia/m06.jpg` e `/midia/m08.jpg`.
   - Link **"Ver todas as 21 fotos"**, que leva para `/fotos`.
10. **Expediente (time)**:
    - Grade **fixa de 5 colunas**, com 5 pessoas em cima e 5 embaixo. No celular, 2 colunas.
    - Fotos 4:5 com `object-position: top`, e nome e cargo abaixo de um fio.
    - A ordem e os cargos estão na referência.
11. **Carreiras + Clientes** (lado a lado):
    - Carreiras é um "classificado" com borda de 3px: "Sua próxima oportunidade começa aqui!", os dois parágrafos, os botões "Cadastrar meu currículo" (`mailto:recrutamento@humaniq.net.br`) e "Confira nossas vagas" (`https://ats.abler.com.br/jobs/humaniq`) e o e-mail de recrutamento.
    - Clientes é uma grade de logos com fios.
    - **Logos**:
      - Por padrão cada logo aparece em preto, com `filter: brightness(0)` e `opacity: .82` sobre a versão `/clientes/mono/<slug>.png`.
      - No **hover e no foco/toque**, troca instantaneamente (sem transition) para a versão colorida `/clientes/cor/<slug>.png`.
      - Cada logo é um `<button>` com `aria-label` igual ao nome da empresa.
      - A lista e a ordem estão em `logos` na referência.
12. **Rodapé**:
    - Logo `/logo-azul.png` e três colunas: Proposta (e-mail da Marcela), Atendimento (atendimento@, WhatsApp 92 98472-7761, Tel. 92 98606-5621) e Endereço (Rua Rio Içá, 191, Sala 304, Nossa Senhora das Graças, Manaus/AM, CEP 69053-100).
    - Linha final: "© 2026 Humaniq Consultoria de RH · @humaniqq" e os links **Termos de Uso** (`/termos`) e **Política de Privacidade** (`/privacidade`).

## 3. Outras páginas

- **`/fotos`**: siga `fotos.reference.html`. Tem o link "Voltar ao início", o título "Fotos" e uma grade em 3 colunas (CSS `columns`) com as 21 fotos e suas legendas. Use `next/image` com width e height reais.
- **`/termos` e `/privacidade`**: crie as duas páginas no mesmo estilo editorial.
  - Escreva um rascunho padrão em português, adequado à LGPD para a Política de Privacidade, e marque no topo de cada página: "Rascunho: texto a ser revisado e aprovado pela Humaniq".
  - Não invente dados que não estão neste briefing. Use os contatos e o endereço acima.
  - Encarregado de dados: deixe "[a definir pela Humaniq]".

## 4. Dados em `lib/site.ts`

Reescreva o arquivo exportando estas constantes, com o conteúdo copiado **literalmente** da referência:

- `site`, `contato` (inclua `emailProposta: "marcela.viana@humaniq.net.br"` e `emailRecrutamento`), `nav`.
- `hero` (título, texto, números).
- `quemSomos` (abertura, parágrafos, citação).
- `missao`, `visao`, `valores`.
- `diferenciais` (6 itens: `titulo` e `texto`).
- `frentes` (9 itens: `n`, `nome`, `intro`, `blocos: { titulo, itens[] }[]`, `metodologia`, `diferencial`, `fecho`).
- `lideranca` (Marcela e Suziany).
- `equipe` (10 pessoas).
- `imprensa` (4 fotos da home).
- `fotos` (as 21 da galeria).
- `clientes` (26 itens: `nome`, `slug`). O logo "Cliente" (`cliente-b`) ainda está sem nome confirmado. Deixe `nome: "Cliente"` e um `// TODO: confirmar nome com a Humaniq`.

## 5. Limpeza

- Remova os componentes que não existem mais no novo design: Diferenciais antigo, FaixaFoto, Midia antigo com o vídeo, e qualquer card ou bento.
  - Se o vídeo `public/midia/humaniq.mp4` não for usado, pode deixar o arquivo, mas não carregue no site.
- Apague `public/equipe/jackelline.jpg` e `public/equipe/yasmin.jpg`, porque essas pessoas saíram do time.
- Apague `public/clientes/cliente-01.png` a `cliente-17.png`, que foram substituídos por `clientes/mono` e `clientes/cor`.
- Atualize `metadata` (title, description, Open Graph), `sitemap.ts` (incluindo `/fotos`, `/termos` e `/privacidade`) e `robots.ts`.

## 6. Qualidade

- Responsivo de 360px a 1440px:
  - As grades viram 1 ou 2 colunas no celular.
  - O título "Humaniq" usa `clamp()`.
  - As abas e a grade das frentes continuam utilizáveis no toque.
- Acessibilidade:
  - `alt` em todas as fotos.
  - Botões reais, foco visível (outline 2px azul), contraste AA.
- `next/image` em todas as fotos, com `sizes` corretos e `priority` só no hero.
- Rode `npm run lint` e `npm run build` sem erros nem avisos de tipo.

## 7. Publicar

1. Crie a branch `redesign/jornal-v2`, faça commits pequenos e descritivos e dê push.
2. Faça o deploy de **preview** na Vercel. O projeto já está ligado em `.vercel/project.json`. Use `vercel` ou o push, se a integração Git estiver ativa. Me mande a URL do preview.
3. Depois que eu confirmar, faça o merge na branch principal e publique em **produção** (`vercel --prod` ou o merge, se a integração Git publicar sozinha). Confirme que o domínio humaniq.net.br está servindo a nova versão.

Se algo do briefing estiver ambíguo, siga os arquivos de referência. Se os dois não resolverem, pergunte antes de inventar conteúdo.
