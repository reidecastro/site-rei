# CONTEXTO DO PROJETO: Site pessoal do Rei de Castro (V3)

> Documento para passar a uma nova sessão do Claude. Atualizado em **28/11/2026**, com base no site publicado em https://reidecastro.github.io/site-rei/ e no que foi decidido nas sessões anteriores.

---

## 0. Como usar este documento (instruções para o Claude)

1. Leia o documento inteiro antes de sugerir qualquer mudança.
2. **Não refaça o que já foi decidido** (seção 9). Se discordar de uma decisão, diga com argumentos, mas não reverta por conta própria.
3. O site é **estático em HTML, CSS e JS puros**, sem framework nem build. Os arquivos editados diretamente pelo Rei são a fonte da verdade. Se ele te enviar os arquivos atuais, trabalhe em cima deles, porque ele pode ter feito edições locais no Geany que você não conhece.
4. Regras de trabalho do Rei na seção 10 (entre elas: **sempre enviar o arquivo completo**, nunca só o trecho alterado).
5. Há suposições e pendências marcadas em **⚠️** nas seções 8 e 11. Confirme com ele antes de tratá-las como fato.

---

## 1. Quem é o dono e qual o objetivo

- **Dono:** Reinaldo de Castro, conhecido como **Rei**. Campinas/SP, freelancer sem CNPJ. Formado em Publicidade e Propaganda com ênfase em Marketing Digital, programador web em nível iniciante e entusiasta de IA.
- **Objetivo do site:** **gerar vendas**. Ele estende a apresentação do Rei quando ele aborda um novo cliente, mostrando experiência, bagagem e portfólio com casos reais, para gerar **autoridade** e converter visitantes em contatos (WhatsApp ou formulário).
- **Público-alvo:** donos de pequenos e médios negócios e empresas de serviço (B2B) que precisam de site, sistema de organização comercial ou automação.
- **Contato público:** WhatsApp (19) 98185-9677 · reidecastro@gmail.com

---

## 2. Posicionamento e copy (decidido)

O Rei quer aparecer **como pessoa e especialista, não como empresa ou agência**. O leque de atividades é amplo, então o site **prioriza um foco e lista o resto como complemento**:

| Prioridade | Frente | Papel |
|---|---|---|
| 1 | Sites e landing pages | Porta de entrada, mais fácil de vender |
| 2 | CRM e captação de leads | Diferencial, com o caso Wolf como prova |
| 3 | IA e automação | Reforço das duas frentes acima |
| Complemento | design gráfico · social media · tráfego pago · branding · conteúdo com IA | Linha "Também resolvo" |

**Diferencial central:** "publicitário que programa" (olhar de marketing + execução técnica).

**Hierarquia do hero (importante):**
1. **Banner (imagem)**, intocável: *"Sistemas web, automação e Inteligência Artificial para destravar operações."* O Rei quer manter exatamente assim, porque "Inteligência Artificial" é tendência e "destravar" é uma palavra forte que mata a dor.
2. **H1** (menor que o banner, de propósito): *"Sites e sistemas que trazem clientes e organizam as suas vendas."*
3. Parágrafo de apoio e botões (WhatsApp e "Ver como funciona").

**Tom:** direto, prático, primeira pessoa ("Sou publicitário e programo"). Sem "nós", sem jargão de agência. Evitar prometer o que não dá para provar. O Rei se considera dev iniciante, então **não usar "sênior" nem "especialista em tudo"**. A força é a combinação rara e a entrega direta ("quem conversa na proposta é quem entrega").

---

## 3. Stack e estrutura de arquivos

- **Tecnologia:** HTML5 + CSS3 + JavaScript vanilla. Fontes Google (Inter e Plus Jakarta Sans). Sem dependências.
- **Hospedagem:** GitHub Pages. Repositório: `reidecastro/site-rei`, branch `main`.
- **Pasta local:** `/home/victor/Desktop/site-rei-v2` (Linux Mint).
- **Arquivos principais:**
  - `index.html`: estrutura, copy e SEO (meta tags, Open Graph, JSON-LD `ProfessionalService`).
  - `style.css`: sistema de design. O CSS da V2 foi mantido e a V3 acrescentou blocos no final, com o comentário `/* V3 ... */`.
  - `script.js`: menu mobile, fallback de imagens, filtro do portfólio, formulário, eventos de analytics e visualizador de imagens (lightbox).
- **Backups da V2:** `index_BKP.html`, `style_BKP.css`, `script_BKP.js`. ⚠️ Eles foram para o repositório por engano e ficam acessíveis pela internet. Foi sugerido removê-los com `git rm --cached` e `.gitignore`. Confirmar se isso foi feito.
- **Assets (`assets/`):** `logo.png`, `hero-banner.jpg|png`, `perfil.jpg|png`, `zap.png`, e as pastas `portfolio/` (6 prints de sites), `design/` (6 peças), `casos/` (`wolf-scraper.png`, `portaria.png`, `tower.png`). As imagens usam fallback automático de extensão (`data-alt-ext`), de `.jpg` para `.png` e vice-versa.

### Design (herdado da V2, mantido)
- Paleta: fundo `#F8FAFC`, texto `#0F172A`, destaque azul `#2563EB`, WhatsApp verde `#16A34A`, `theme-color #141E61`.
- Fontes: Plus Jakarta Sans (títulos) e Inter (corpo). Cards com raio de 12 a 20px.
- Mobile-first, breakpoints em 640, 721, 921 e 1099px. Abaixo de 1100px o menu vira hambúrguer.

---

## 4. Estrutura da página (ordem atual, V3)

Hero → **Sobre** → **O que faço** → **Depoimentos** → **Caso em destaque (Wolf)** → **Portfólio** → **Como funciona** → **Manutenção mensal** → **FAQ** → **Contato** → LGPD → rodapé. Botão flutuante de WhatsApp fixo.

Menu: Sobre · Serviços · Depoimentos · Casos · Portfólio · Processo · Planos · **[Falar comigo]**. Os rótulos foram encurtados para caber em uma linha (a versão anterior quebrava em duas).

Detalhes por seção:
- **Depoimentos:** 6 vídeos do YouTube embutidos (nocookie, lazy). É o maior ativo de prova social, e foi posicionado acima do portfólio de propósito.
- **Caso Wolf:** história em 3 blocos (problema / o que construí / para o seu negócio) com CTA de WhatsApp, mais 3 cards com imagem e a descrição "O que faz" e "A dor que resolve":
  1. Captação de leads B2B e CRM (Wolf)
  2. Sistema Portaria Remota
  3. Jogo North Tower Defense (projeto pessoal, com os rótulos "O que é" e "Por que está aqui", porque um jogo não resolve dor de cliente)
- **Portfólio:** filtro Todos / Sites / Design gráfico. 6 sites com print e botão "Assistir passeio" (vídeo no YouTube) e 6 peças de design. **A maioria dos sites já saiu do ar por decisão dos clientes**, e por isso o Rei gravou "passeios" em vídeo enquanto estavam ativos. O texto da seção explica isso de forma transparente.
- **Como funciona:** 5 passos (Conversa, Proposta, Construção, Entrega, Suporte).
- **Planos:** Manutenção a partir de R$ 150/mês e Manutenção + Evolução a partir de R$ 300/mês. Projetos novos **não têm preço fechado**, são orçados caso a caso, e o FAQ explica o que influencia o valor.
- **FAQ:** 6 perguntas em `<details>` (custo, prazo, propriedade do código, conteúdo pronto, atendimento remoto, pós-entrega).

---

## 5. Formulário e captação

- Formulário "Resumo rápido": nome, empresa ou WhatsApp, serviço de interesse, faixa de investimento, mensagem, mais um campo honeypot anti-spam.
- **Envio real via Web3Forms** (`script.js`, constante `WEB3FORMS_KEY`, por volta da linha 67). A chave é pública por design e só serve para enviar para o e-mail do Rei. O envio foi **testado em 28/11/2026, funcionou e chegou na caixa de entrada**, sem cair no spam.
- **Fallback:** se o Web3Forms falhar ou a chave estiver vazia, o formulário abre o WhatsApp com o resumo pronto, sem perder o lead.
- Botão "Copiar resumo" copia o texto do formulário.
- ⚠️ O Rei disse que ia **restringir a chave ao domínio** no painel do Web3Forms. Confirmar se foi feito. Quando houver domínio próprio (V4), atualizar lá.

### Eventos de analytics (preparados, sem ferramenta instalada)
- Cliques em WhatsApp disparam `whatsapp_click` com a origem (`hero`, `caso Wolf`, `contato`, `botão flutuante`).
- Envio do formulário dispara `form_submit`. Cliques nos passeios em vídeo disparam `portfolio_tour`.
- Eles só são registrados se existir `gtag` (GA4) ou `dataLayer` (GTM). **Hoje não há analytics instalado**, e o Rei disse que "no momento não há necessidade".

---

## 6. SEO

- Title, description, canonical, Open Graph, Twitter card e JSON-LD `ProfessionalService` (Campinas/SP, Brasil), todos atualizados para a V3.
- Imagem OG = `perfil.jpg` (480×480).
- **Não existem:** `sitemap.xml`, `robots.txt`, imagem OG 1200×630, domínio próprio.

---

## 7. Histórico: o que mudou da V2 para a V3

Origem: uma análise crítica e sincera do site V2 (a pedido do Rei, que não queria bajulação). Principais pontos levantados e o que foi feito:

| Crítica | Status |
|---|---|
| Hero genérico e posicionamento diluído | ✅ Novo hero, foco em 3 frentes e "publicitário que programa" |
| "Quem somos" fraco e no plural | ✅ Virou "Marketing e código na mesma mesa", em primeira pessoa |
| Formulário abria Gmail via `mailto` (perdia leads) | ✅ Envio real com Web3Forms e fallback WhatsApp |
| Botão "Copiar resumo" sem função | ✅ Corrigido |
| Depoimentos escondidos no fim | ✅ Subiram para logo depois dos serviços |
| Casos sem estrutura, jogo misturado aos casos B2B | ✅ Caso Wolf em 3 blocos, jogo rebaixado a "projeto pessoal" |
| Casos sem descrição | ✅ "O que faz" e "A dor que resolve" em cada card |
| Portfólio sem explicar a ausência de links | ✅ Texto transparente + passeios em vídeo |
| Selo repetido "Acervo Real" | ✅ Removido |
| Sem "Como funciona" nem FAQ | ✅ Criados |
| Menu truncado e com palavras em duas linhas | ✅ Rótulos curtos, sem quebra, hambúrguer em telas médias |
| H1 do hero competia com o banner | ✅ H1 reduzido (aprovado pelo Rei: "ficou perfeito") |
| Sem medição | 🟡 Eventos prontos, ferramenta ainda não instalada |
| Domínio `github.io` e Gmail passam amadorismo | ⏳ Adiado para a V4 |
| Sem CNPJ trava vendas B2B | ⏳ Não tratado. Sugerido verificar se a atividade se enquadra como MEI |

---

## 8. Pendências abertas

**Antes de considerar a V3 100% fechada**
- [ ] **Dois `TODO` em comentários HTML** no `index.html`. O Rei disse que vai editar localmente no Geany. Confirmar se já fez:
  - Seção **Sobre**: acrescentar uma frase com **número real** (projetos entregues ou anos como autônomo). **Não inventar números.**
  - **Caso Wolf**: dizer o **vínculo do Rei com a Wolf** (para não parecer cliente comum) e incluir um **resultado concreto** (leads captados, tempo economizado).
- [ ] ⚠️ **Descrição do Portaria Remota:** a "dor que resolve" foi **deduzida pelo Claude** a partir do print (visitantes, entregas, ocorrências). Confirmar com o Rei se reflete o problema real.
- [ ] Restringir a chave do Web3Forms ao domínio (ver seção 5).
- [ ] Remover os arquivos `_BKP` do repositório público, se ainda não foi feito.
- [ ] O caso Wolf conta o "problema" duas vezes (bloco "O problema" e card). Avaliar encurtar um deles.

**V4 (planejado pelo Rei)**
- [ ] Domínio próprio (.com.br) apontando para o GitHub Pages.
- [ ] E-mail profissional com o domínio.

**Backlog de ideias (do maior retorno ao menor, nada decidido)**
- Analytics (GA4 ou Clarity) para medir cliques e envios.
- Oferta de entrada com preço âncora (ex.: "landing page em X dias por R$ Y"), além do "caso a caso".
- Isca de baixo atrito: mini-auditoria gratuita do site do prospect em vídeo curto.
- Demo do CRM com dados fictícios (vídeo de 60 segundos ou ambiente de teste).
- Agendamento direto (Cal.com ou Calendly).
- Páginas por nicho (ex.: CRM para terceirização) e página personalizada por prospect (`?empresa=Nome`).
- PDF de apresentação de 1 página para enviar no WhatsApp.
- `sitemap.xml`, `robots.txt`, imagem OG 1200×630 e perfil no Google Meu Negócio.
- Otimização de performance (WebP, facade nos vídeos do YouTube) e teste no PageSpeed.
- Revisar os valores dos planos mensais (R$ 150 e R$ 300 foram mantidos da V2, e o Rei já indicou que pode ajustar).

---

## 9. Decisões já tomadas (não reverter sem conversar)

1. **O texto do banner do hero fica exatamente como está.** O H1 abaixo dele é menor, de propósito.
2. **Posicionamento como pessoa/especialista, não como agência.**
3. **Não há preço fechado para projetos novos.** Só os planos mensais têm valor "a partir de".
4. **"© 2027" no rodapé é proposital**, escolha do Rei.
5. O jogo North Tower Defense **não é um caso comercial**: fica como projeto pessoal e laboratório.
6. O visual da V2 (paleta, fontes, cards) foi **mantido**.
7. Analytics **não é prioridade agora**. Domínio e e-mail ficam para a **V4**.
8. O fallback de formulário para WhatsApp é desejado (o Rei prefere não perder o contato).

---

## 10. Como o Rei gosta de trabalhar com o Claude

- **Idioma:** português do Brasil.
- **Tom:** direto, técnico, prático, **sem enrolação e sem bajulação**. Ele pede crítica sincera, e correções de pensamento são bem-vindas.
- **Código:** quando ele precisa colar ou substituir arquivos, **sempre entregar o arquivo COMPLETO**, nunca só o trecho alterado.
- **Ações via ferramentas (GitHub, Supabase etc.):** primeiro discutir o plano, e só executar depois do "Pode ir" explícito dele.
- Ele prefere **análises mais profundas que acertam o objetivo** a respostas superficiais, e gosta de sugestões de ferramentas quando fizerem sentido.
- Ele usa Linux Mint, edita arquivos no Geany e publica por terminal.

### Fluxo de publicação (git)
```bash
cd /home/victor/Desktop/site-rei-v2
git status
git add .
git commit -m "mensagem do que mudou"
git push
```
Depois de 1 a 2 minutos o GitHub Pages atualiza. Testar com `Ctrl+Shift+R` para evitar cache.

---

## 11. Observações finais e limites

- Quem escreveu este documento viu o conteúdo textual do site publicado, **não a renderização visual**. O Rei validou o visual no navegador (menu, hero e casos aprovados em print).
- Os números de contato e os dados de desempenho **não foram medidos**: não há analytics. Qualquer afirmação sobre "conversão" é hipótese.
- Alguns textos (descrição do Portaria Remota, respostas do FAQ) foram **redigidos pelo Claude como rascunho** e aprovados pelo Rei sem revisão detalhada. Vale revisar o tom e a veracidade quando houver oportunidade.
- Próximo passo natural: **pedir ao Rei os `TODO` preenchidos** (número real em "Sobre", vínculo e resultado da Wolf) e partir para a **V4** (domínio, e-mail profissional e analytics).
