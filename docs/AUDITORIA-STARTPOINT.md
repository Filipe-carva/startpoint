# Auditoria de marca, UX, acessibilidade e conformidade: START POINT

Data da auditoria: 28 de dezembro de 2026
Âmbito: `https://startpoint.pt`, `https://www.aauminho.pt`, perfil público `@startpoint.pt` no Instagram e base inicial do repositório `startpoint-2.0` (`index.html`, `styles/main.css`, `js/data.js`, `js/app.js`, `README.md`).

Este documento regista o estado real da presença digital da START POINT em produção, a identidade visual institucional verificada na Associação Académica da Universidade do Minho (AAUMinho) e as lacunas detetadas na versão inicial do protótipo 2.0. Todos os valores cromáticos, tipográficos e defeitos funcionais listados abaixo resultam de inspeção direta na data indicada.

## 1. Património de marca verificado

A identidade da START POINT combina uma base roxa escura com acentos em rosa coral e integra o ecossistema institucional da AAUMinho, cujo azul próprio aparece nas valências de empregabilidade e empreendedorismo (GIP e Liftoff).

### 1.1 Paleta cromática oficial e transposição para a versão 2.0

| Função | Valor verificado em produção | Origem | Transposição acessível na versão 2.0 |
| --- | --- | --- | --- |
| Roxo institucional (fundos escuros, títulos) | `#362b70` | `startpoint.pt` | `--color-brand: #362b70` (bases profundas `#1f1745` e `#161130`) |
| Violeta escuro (sobreposições, FAQ inativa) | `#310753`, `#3f166e` | `startpoint.pt` | Substituído por fundos sólidos `#1f1745` e sobreposições controladas |
| Rosa coral (CTAs primários, destaque no hero, ícones) | `#f24662` | `startpoint.pt` | `--color-accent: #f24662` (hover `#d4324e`) |
| Rosa vivo (destaques secundários) | `#ff005e`, `#ff0084` | `startpoint.pt` | `--color-accent-secondary: #e11d64` (variante acessível) |
| Superfície lavanda-cinza | `#cacad9` | `startpoint.pt` | Papel `#f7f6fb`, cartão `#fdfcff`, superfície `#eceaf6`, borda `#d6d2ea` |
| Azul institucional AAUMinho (GIP e Liftoff) | `#008bc7` | `aauminho.pt` | `--color-aaum: #008bc7` (texto acessível `#006896`, >= 4.5:1) |
| Azul claro AAUMinho | `#c2edff` | `aauminho.pt` | `--color-aaum-soft: #e6f5fc` |
| Neutros AAUMinho | `#121213`, `#585858` | `aauminho.pt` | Tintas sobre claro `#1b1538`, `#3f3863` e `#5c557d` (>= 4.5:1) |

A versão 2.0 evita gradientes entre roxo e azul ou entre roxo e rosa. A intensidade cromática da marca é gerida através de fundos sólidos e papel ligeiramente tingido (`#f7f6fb`), preservando contraste legível em texto e controlos.

### 1.2 Tipografia, logótipo e co-branding

1. Tipografia em produção: `startpoint.pt` carrega a família `Canaro` através de 18 regras `@font-face` apontadas a ficheiros `.otf`, acompanhadas por um pedido partido a `uag-google-fonts-213-css` com o parâmetro inválido `family=Default`. O site `aauminho.pt` utiliza `Montserrat`. Para a plataforma 2.0, o sistema de design adota `Space Grotesk` nos títulos e `DM Sans` no corpo de texto, garantindo peso leve, legibilidade em interfaces densas e suporte completo à acentuação portuguesa.
2. Logótipo: `startpoint.pt` disponibiliza apenas um ficheiro PNG rasterizado (`https://startpoint.pt/wp-content/uploads/2026/06/cropped-Startpoint-Logo-1-132x60.png`), sem versão vetorial SVG publicada. A marca consiste num pino de localização arredondado com a letra "S" em espaço negativo, assente sobre um pequeno anel oval, junto à assinatura empilhada `START / POINT`.
3. Presença em redes sociais: o perfil `@startpoint.pt` no Instagram soma 4 409 seguidores (com a navegação de publicações bloqueada a utilizadores sem sessão iniciada). Os destaques públicos incluem `SUMMIT 26`, `Mentoring Point`, `Oportunidades`, `Estágios Verão`, `ACADEMY` e `MEETUPS`. As miniaturas visíveis confirmam a assinatura conjunta com AAUMinho, Liftoff e GIP.

## 2. Falhas detetadas no site em produção (`startpoint.pt`)

A auditoria direta a `startpoint.pt` revelou problemas críticos que impedem inscrições, quebram a leitura em desktop e deixam a organização exposta a incumprimento legal.

### 2.1 Conversão e fluxos quebrados

- Botão "Saber mais!" de Guimarães na página inicial: tem `href=null`, resultando num clique morto sem qualquer resposta.
- Página `/programa/`: todos os 6 botões "Junta-te a nós" usam `href="#"` e o botão de apelo à ação no fundo da página tem `href=null`. Entre todas as iniciativas listadas, apenas o Setup Your Idea direciona para um Google Form externo.
- Autenticação em silo externo: o acesso remete para `https://startpoint.epicje.pt/login` sem qualquer explicação prévia sobre o que é a plataforma externa, que dados exige ou como regressar ao site principal.

### 2.2 Defeitos de interface, layout e código

- Widget GTranslate (`PT ^`): abre um menu suspenso vazio e sobrepõe-se ao conteúdo textual durante o scroll.
- Colisão de elementos flutuantes: o botão `#ast-scroll-top` sobrepõe-se diretamente ao selo do Google reCAPTCHA no canto inferior.
- Falhas gráficas de renderização: surgem retângulos em azul-marinho escuro ou preto por baixo do CTA do hero e nos cantos dos cartões de empresas.
- Menu mobile em desktop: o tema Astra renderiza o botão hambúrguer de navegação mobile na resolução 1440x900.
- Duplicação de DOM: existem blocos duplicados e ocultados apenas por CSS (`.uag-hide-desktop`), aumentando o peso da página e o risco de manutenção dessincronizada.

### 2.3 Inconsistência editorial, conteúdo em falta e higiene SEO

- Mistura de idiomas: títulos e botões em inglês ("Frequently Asked Questions", "Read More") aparecem no meio de páginas em português.
- Nome da marca instável: o texto alterna entre "Startpoint", "START POINT" e "Start Point". A versão 2.0 fixa a grafia oficial em `START POINT`.
- Escalões de patrocínio incoerentes: coexistem formatos distintos como "GOLD", "Silver" e "Bronze".
- Páginas incompletas em produção: os avisos "(Em atualização)" permanecem publicados em `/empresas/`, `/empresas-braga/`, `/empresas-guimaraes/` e `/programa/`.
- Página obsoleta indexada: a rota `/antiga/` continua acessível com resposta HTTP 200 e incluída no sitemap XML.
- Lacunas de conteúdo face ao ecossistema real: o site regista 0 testemunhos, 0 podcasts, 0 revistas, 0 vídeos incorporados e 0 referências ao GIP ou à Liftoff, apesar de estas estruturas surgirem no co-branding do Instagram oficial.

### 2.4 Acessibilidade e conformidade legal (RGPD)

- Imagens sem descrição: quase todas as imagens têm atributo `alt` omisso ou vazio.
- Imagens de modelo por remover: a página `/edicoes-anteriores/` mantém ficheiros de template (`zipwp-image-252.jpg` e `zipwp-image-251.jpg`).
- Hiperligações vazias e contraste baixo: foram detetadas etiquetas `<a>` sem conteúdo acessível e combinações de cor com contraste insuficiente, nomeadamente `rgba(54,43,112,0.67)` sobre `#cacad9`.
- Vazio legal completo: não existe Política de Privacidade, Termos e Condições, Política de Cookies nem aviso informativo RGPD, embora o site recolha dados pessoais através de formulários SureForms e carregue Google reCAPTCHA.

## 3. Diagnóstico da base inicial START POINT 2.0 (pré-refatoração)

Antes das alterações estruturais da versão 2.0, foram inspecionados os ficheiros `index.html`, `styles/main.css`, `js/data.js`, `js/app.js` e `README.md` presentes no repositório. O protótipo inicial resolveu a navegação local, mas acumulou desvios claros face à marca, à acessibilidade e aos requisitos de produção.

1. Divergência cromática face à marca oficial: apesar de o `README.md` referir fidelidade às cores `#362b70` e `#f24662`, o ficheiro `styles/main.css` (linhas 1 a 23) define uma paleta monocromática escura (`--ink-950: #0b0d14`, `--ink-900: #131622`, `--brand-accent: #e03a55`) sem incluir o roxo `#362b70`, o coral `#f24662` nem o azul AAUMinho `#008bc7`.
2. Quebra do sistema de tokens e estilos inline: foram contabilizadas 55 cores hexadecimais literais em `styles/main.css`, 18 em `js/app.js` (como `#0b0d14` no SVG do código QR) e 5 em `index.html`. Existem ainda 41 atributos `style="..."` em `index.html` e 69 em templates gerados por `js/app.js`.
3. Falhas técnicas de acessibilidade e movimento: `styles/main.css` contém 4 declarações `transition: all` (linhas 292, 1020, 1528 e 1621), 0 regras `:focus-visible`, 0 blocos `@media (prefers-reduced-motion: reduce)` e não aplica `overflow-x: clip` em `html` e `body`.
4. Padrões visuais a corrigir (Hallmark): a classe `.eyebrow-label` (maiúsculas com `letter-spacing: 0.14em`) aparece 11 vezes em `index.html` e 3 vezes em `js/app.js`. Metadados unidos por ponto médio surgem em 18 ocorrências em `index.html` (incluindo o placeholder de palavra-passe), 6 em `js/data.js` e 25 em `js/app.js`. Em contrapartida, os ficheiros base já evitam emojis decorativos como ícones, disciplina que deve manter-se intacta.
5. Dados fictícios na camada de dados: `js/data.js` (linhas 415 a 429) lista 5 estudantes inventados em `engagementStudents` (Beatriz Machado, Tiago Gonçalves, Inês Carvalho, Diogo Ribeiro e Mariana Costa, com números de aluno fictícios) e totais não verificados em `engagementSchools`. Dados fabricados não devem figurar numa plataforma institucional.
6. Navegação mobile incompleta: abaixo dos 980px (`styles/main.css`, linhas 1981 a 2013), não existe menu mobile dedicado; a barra `.nav-tabs` apenas passa para uma linha inferior com deslocamento horizontal (`overflow-x: auto`).
7. Lacunas funcionais e de operação para produção: a base inicial não dispõe de estúdio de administração com controlo de acessos por perfil (Admin RBAC), não tem integração com Firebase e Storage, não inclui configuração de publicação para Vercel nem páginas legais dedicadas (Termos e Privacidade), e omite separadores dedicados para GIP, Liftoff, Media e Testemunhos.

## 4. Matriz de correção e critérios de aceitação (versão 2.0)

| Domínio | Problema verificado | Correção na versão 2.0 | Critério de verificação |
| --- | --- | --- | --- |
| Identidade visual | Monocromático `#0b0d14` no protótipo; PNG único e fonte partida no site atual | Tokens oficiais em `styles/tokens.css` (`#362b70`, `#f24662`, `#008bc7`, `#f7f6fb`), `Space Grotesk` e `DM Sans`, logótipo vetorial consistente | Zero hex/fontes literais fora de `:root` e conformidade com `.hallmark/brand-spec.md` |
| Navegação e UX | Links mortos (`href=null` / `#`), menu hambúrguer em desktop, sem gaveta mobile no protótipo | Rotas funcionais em todas as atividades e cidades; navegação edge-aligned em desktop e gaveta mobile abaixo de 1120px | Zero botões mortos; navegação testada de 375px a 1920px |
| Acessibilidade e código | Sem `:focus-visible`, sem `prefers-reduced-motion`, `transition: all`, 110 estilos inline, eyebrows e pontos médios | `overflow-x: clip`, `:focus-visible` imediato, fallback de movimento reduzido, remoção de estilos inline, eyebrows e pontos médios | `sloplint.mjs --render` sem falhas `FAIL` e contraste AA verificado |
| Rigor factual | Nomes inventados em `engagementStudents` e imagens `zipwp` no site atual | Remover rankings fabricados; marcar claramente espaços de submissão comunitária ou dados reais geridos em painel | Zero nomes, métricas ou testemunhos inventados no código |
| Ecossistema AAUMinho | Ausência de GIP, Liftoff, Media e Testemunhos em `startpoint.pt` e no protótipo | Secções dedicadas para GIP, Liftoff, Media (vídeo, áudio, publicações) e Testemunhos moderados | Todas as valências acessíveis na navegação principal |
| Legal e operação | Zero páginas legais/RGPD; sem Admin RBAC, Firebase/Storage ou configuração Vercel | Páginas `privacidade.html` e `termos.html` com consentimento RGPD, painel Admin RBAC, arquitetura Firebase/Storage e `vercel.json` | Ligações legais ativas no rodapé e formulários; rotas estáticas prontas para deploy |
