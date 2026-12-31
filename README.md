# START POINT 2.0 (AAUMinho)

Plataforma web oficial de emprego, empreendedorismo e formação da Associação Académica da Universidade do Minho (AAUMinho), pensada para os campi de Gualtar (Braga) e de Azurém (Guimarães).

O projeto evolui o site anterior da START POINT para uma aplicação modular, rápida e acessível, com gestão centralizada de conteúdos, integração preparada para Firebase (Authentication, Cloud Firestore e Cloud Storage), publicação na Vercel e documentação legal em português europeu.

## Identidade visual e cores oficiais

A interface recupera as cores reais da START POINT e da AAUMinho, evitando o tema escuro monocromático anterior:

- Roxo profundo START POINT: `#362b70` (fundo de destaque, títulos e estruturas principais)
- Coral START POINT: `#f24662` (ações primárias e realces)
- Rosa vivo acessível: `#e11d64` (variante com maior contraste para destaques)
- Azul institucional AAUMinho: `#008bc7` (identidade dos gabinetes GIP e Liftoff; variante de texto `#006896` para contraste em fundo claro)
- Superfícies claras: `#f7f6fb` (fundo geral), `#fdfcff` (painéis), `#eceaf6` (zonas de apoio) e `#d6d2ea` (contornos)
- Tipografia: `Space Grotesk` nos títulos e `DM Sans` no texto corrido

Os tokens vivem em [styles/tokens.css](styles/tokens.css), com regras de base em [styles/base.css](styles/base.css) e componentes em [styles/main.css](styles/main.css).

## Principais áreas e separadores

- **Início**: apresentação editorial da 18.ª edição (Braga e Guimarães), parceiros, métricas verificadas, acessos diretos aos gabinetes, destaques de empreendedorismo, apelo a recrutadores e perguntas frequentes.
- **Programa**: atividades da START POINT com pesquisa, filtros por cidade e categoria, inscrição imediata e geração de bilhete QR digital.
- **Estágios**: Bolsa de Estágios com cálculo de compatibilidade por área de interesse, filtros e simulador de alertas seletivos por email.
- **GIP**: área dedicada ao Gabinete de Inserção Profissional da AAUMinho, com missão, serviços, equipa real, contactos e agenda própria.
- **Liftoff**: área dedicada ao Gabinete de Empreendedorismo da AAUMinho, com programas (`Liftoff Working Ideas`, `Liftoff To Market`, `Take and Share`, `Startup Point x Startup Braga`, `Innovation Day`), equipa real, submissão de projetos e agenda própria.
- **Media**: catálogo de vídeos, podcasts e magazines digitais, compatível com ficheiros carregados no Estúdio Admin ou ligações externas (YouTube, Vimeo, Spotify e PDF).
- **Opiniões**: testemunhos verificados da comunidade e formulário de submissão para utilizadores autenticados, sujeito a moderação prévia antes de publicação.
- **Passaporte**: progresso de participação, leitura simulada de QR em bancas, distinções, privilégios AAUMinho e participação por escola.
- **Empresas**: listagem de entidades parceiras com pesquisa, filtros, ligação direta a vagas e formulário para novas empresas.
- **Login / Registo**: criação de conta académica, início de sessão, gestão de interesses, preferências de notificação, bilhetes QR e encerramento de sessão (`Terminar sessão`).
- **Admin Studio**: separador visível apenas para administradores (RBAC). Permite publicar vídeos, podcasts, magazines e atividades (Programa, GIP e Liftoff) com carregamento drag-and-drop ou URL externo, pré-visualização automática do cartão editorial, tabela de gestão e fila de moderação de Opiniões.

## Contas de demonstração (modo local)

Quando o Firebase ainda não está configurado, a aplicação arranca em modo local de pré-visualização com persistência em `localStorage`. Podes testar ambos os perfis através dos botões rápidos no separador **Login / Registo** ou introduzindo as credenciais abaixo:

| Perfil | Email | Palavra-passe | Acesso |
| --- | --- | --- | --- |
| Estudante (demo) | `a104582@alunos.uminho.pt` | `startpoint2026` | Perfil académico, inscrições, estágios, passaporte e submissão de opiniões |
| Administrador (demo) | `admin@aaum.pt` | `admin2026` | Tudo o anterior e acesso ao Admin Studio e fila de moderação |

Nota: estas credenciais servem apenas para demonstração local e devem ser substituídas por utilizadores reais no Firebase Authentication antes da publicação definitiva.

## Como abrir localmente

1. **Abertura direta**: abre [index.html](index.html) no navegador (Chrome, Edge ou Firefox). O modo local funciona mesmo através do protocolo `file://`.
2. **Servidor local HTTP (recomendado para notificações do navegador e carregamento de módulos Firebase)**:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Depois abre `http://localhost:8090` no navegador.

## Configuração do Firebase

A camada de serviços em `js/firebase-service.js` ativa automaticamente o Firebase v11 (Authentication, Cloud Firestore e Cloud Storage) assim que `js/firebase-config.js` contém credenciais válidas e a página corre em `http://` ou `https://`.

O guia completo passo a passo (criação do projeto Firebase, ativação de Email/Password e Google Sign-In, criação do documento `/admins/{uid}`, índices, regras de Firestore e Storage, e publicação das regras com `firebase deploy`) está disponível em [docs/FIREBASE-VERCEL-SETUP.md](docs/FIREBASE-VERCEL-SETUP.md).

## Publicação na Vercel

O ficheiro [vercel.json](vercel.json) já está configurado para publicação estática direta na Vercel:

- `cleanUrls: true` e `trailingSlash: false` para URLs limpas.
- Reescritas explícitas de `/termos` para [termos.html](termos.html) e de `/privacidade` para [privacidade.html](privacidade.html).
- Cabeçalhos de segurança HTTP (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` e `Content-Security-Policy` compatível com Google Fonts, Firebase, embeds YouTube/Vimeo/Spotify e pré-visualizações `blob:`/`data:`).
- Cabeçalhos de cache otimizados para `/assets/*`, `/styles/*` e `/js/*`.

Passos rápidos para publicar:

1. Envia o repositório para GitHub, GitLab ou Bitbucket (ou utiliza o comando `vercel` na raiz do projeto).
2. Na Vercel, importa o repositório sem comando de build (projeto estático na raiz `.`).
3. Após o deploy, confirma que as rotas abaixo respondem corretamente:
   - `/` (`index.html`)
   - `/termos` (`termos.html`)
   - `/privacidade` (`privacidade.html`)

## Documentação legal e RGPD

- [termos.html](termos.html): Termos e Condições de Utilização (versão de 28 de dezembro de 2026).
- [privacidade.html](privacidade.html): Política de Privacidade e Proteção de Dados alinhada com o RGPD e a Lei n.º 58/2019 (versão de 28 de dezembro de 2026).

Ambos os documentos incluem aviso de revisão jurídica final recomendada pela AAUMinho antes da entrada definitiva em produção.
