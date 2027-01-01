# Guia de Configuração Firebase e Cloudflare: START POINT 2.0

Este guia explica, passo a passo, como ligar a plataforma **START POINT 2.0 (AAUMinho)** a um projeto real do Google Firebase (Authentication, Cloud Firestore e Cloud Storage) e publicar o site no Cloudflare.

Enquanto o ficheiro `js/firebase-config.js` mantiver os valores de exemplo (`REPLACE_WITH_...`), a aplicação funciona automaticamente em **modo local de pré-visualização** com `localStorage`, permitindo testar o programa, a bolsa de estágios, os gabinetes GIP e Liftoff, a área Media, os testemunhos e o Estúdio Admin sem necessidade de servidor.

---

## 1. Criar o projeto Firebase

1. Aceda à consola do Firebase em `https://console.firebase.google.com`.
2. Clique em **Criar projeto** (ou **Add project**) e atribua um nome identificativo, por exemplo `startpoint-aaum`.
3. Opcionalmente desative o Google Analytics se não pretender recolha adicional de métricas de utilização (recomendado para simplificar a conformidade RGPD).
4. Depois de criado o projeto, abra **Definições do projeto > Geral > As suas apps**.
5. Escolha **Web (`</>`)**, dê o nome `START POINT 2.0` e registe a aplicação.
6. Copie o objeto `firebaseConfig` gerado pelo Firebase.

---

## 2. Configurar os serviços Firebase

### Authentication (início de sessão)

1. Na barra lateral, abra **Build > Authentication > Começar**.
2. No separador **Sign-in method**, ative:
   - **Email/Palavra-passe** (Email/Password).
   - **Google** (defina o nome público `START POINT AAUMinho` e o email de suporte `startpoint@aaum.pt`).
3. No separador **Settings > Authorized domains**, adicione o domínio de produção do Cloudflare (por exemplo `startpoint.<conta>.workers.dev` ou o domínio próprio) e, se testar localmente, confirme que `localhost` está presente.

### Cloud Firestore (base de dados)

1. Abra **Build > Firestore Database > Criar base de dados**.
2. Escolha a localização europeia mais próxima para cumprimento de boas práticas de proteção de dados (por exemplo `europe-west1` ou `eur3`).
3. Inicie em **modo de produção** (as regras oficiais serão aplicadas a partir do ficheiro `firestore.rules`).

### Cloud Storage (vídeos, áudios, magazines e capas)

1. Abra **Build > Storage > Começar**.
2. Escolha a mesma região europeia da base de dados.
3. Inicie em modo de produção (as regras serão aplicadas a partir de `storage.rules`).

Limites definidos em `storage.rules`:
- Imagens e capas (`image/jpeg`, `image/png`, `image/webp`, `image/avif`): até 5 MB
- Magazines e guias em PDF (`application/pdf`): até 20 MB
- Podcasts e áudio (`audio/mpeg`, `audio/mp3`, `audio/wav`, `audio/ogg`, `audio/mp4`, `audio/x-m4a`): até 50 MB
- Vídeos (`video/mp4`, `video/webm`, `video/quicktime`): até 150 MB

---

## 3. Ligar as credenciais no projeto

1. Abra o ficheiro `js/firebase-config.js`.
2. Substitua cada placeholder pelos valores reais do seu objeto `firebaseConfig`:

```js
window.FIREBASE_CONFIG = {
  apiKey: 'SUA_API_KEY',
  authDomain: 'seu-projeto.firebaseapp.com',
  projectId: 'seu-projeto',
  storageBucket: 'seu-projeto.firebasestorage.app',
  messagingSenderId: 'SEU_SENDER_ID',
  appId: 'SEU_APP_ID'
};
```

3. Guarde o ficheiro. A função `window.isFirebaseConfigured()` passa automaticamente a devolver `true` quando a plataforma for aberta através de `http://localhost` ou `https://`. (Por segurança do navegador, o protocolo `file://` mantém sempre o modo local.)

---

## 4. Publicar regras e índices com Firebase CLI

1. Instale ou atualize a CLI do Firebase (caso ainda não tenha):

```powershell
npm install -g firebase-tools
```

2. Copie o ficheiro de exemplo `.firebaserc.example` para `.firebaserc` e substitua `REPLACE_WITH_FIREBASE_PROJECT_ID` pelo `projectId` real do seu projeto.
3. Autentique-se e publique as regras de Firestore, os índices e as regras de Storage:

```powershell
firebase login
firebase deploy --only firestore:rules,firestore:indexes,storage
```

Verifique que os três elementos concluem sem erros antes de abrir a plataforma ao público.

---

## 5. Definir contas de administrador (RBAC real)

Em produção, o acesso ao **Estúdio Admin** e a permissão para escrever em `media`, `activities`, `gip_activities`, `liftoff_activities`, `internships`, `testimonials` e no Cloud Storage **não dependem** da lista local `adminAllowlist` de `js/data.js`.

O controlo de acesso real é validado no servidor pelas regras `firestore.rules` e `storage.rules` através da existência de um documento em `/admins/{uid}`:

1. Peça ao administrador responsável para criar conta ou iniciar sessão uma vez na aplicação (Email/Password ou Google).
2. Na consola Firebase, abra **Authentication > Users** e copie o **User UID** dessa conta.
3. Abra **Firestore Database** e crie uma coleção chamada `admins`.
4. Dentro de `admins`, crie um documento cujo **ID do documento** seja exatamente o **User UID** copiado.
5. Adicione os campos informativos:
   - `email` (string): por exemplo `startpoint@aaum.pt`
   - `name` (string): nome do responsável
   - `role` (string): `admin`
   - `active` (boolean): `true`
6. Peça ao utilizador para recarregar a página. O botão **Estúdio Admin** ficará disponível automaticamente e a escrita na base de dados e Storage passará a ser autorizada.

Para revogar o acesso de um administrador, basta apagar o respetivo documento em `/admins/{uid}`.

---

## 6. Carregar os dados iniciais no Firestore (opcional)

No modo local, a aplicação lê automaticamente os dados base de `js/data.js`. Num projeto Firebase novo, as coleções começam vazias até que:
- Um administrador publique conteúdos diretamente através do **Estúdio Admin** (Media, Atividades do Programa, Atividades GIP, Atividades Liftoff); ou
- A equipa técnica importe documentos iniciais para `activities`, `gip_activities`, `liftoff_activities`, `internships`, `media` e `testimonials` a partir da consola Firebase ou de um script administrativo com Firebase Admin SDK.

### Coleções operacionais adicionais (v11 e v12)

- `applications`: candidaturas reais a estágios submetidas por estudantes autenticados (`applicantUid`, `internshipId`, `company`, `role`, `studentName`, `studentNumber`, `studentEmail`, `course`, `interests`, `city`, `modality`, `stipend`, `status: 'submitted'`, `createdAt`). Leitura permitida apenas ao próprio candidato ou a administradores.
- `registrations`: inscrições reais em atividades (`${uid}_${activityId}`), persistidas em paralelo com as listas do perfil em `/users/{uid}`. Quando o staff valida presença, pode marcar `checkedIn: true`, `checkedInAt` e `checkedInBy`.
- `checkins`: presenças presenciais validadas apenas por administradores através do Scanner QR ou entrada manual (`${studentUid}_${targetId}`). Cada presença atribui pontos verificados (`+50` atividade, `+30` stand) no documento `/users/{uid}` sem permitir auto-atribuição por estudantes (anti-batota em `firestore.rules`).
- `mail`: fila opcional de emails no formato da extensão oficial **Trigger Email from Firestore** (`to`, `templateType`, `message: { subject, html, text }`, `authorUid`, `createdAt`).
- **Testemunhos públicos:** visitantes e estudantes consultam apenas documentos de `testimonials` com `approved == true`; apenas administradores lêem a coleção completa para moderação.
- **Login com Google e RGPD:** contas Google novas devolvem `needsOnboarding: true` sem criar documento em `/users/{uid}` nem assumir consentimento automático; o perfil só é criado após conclusão explícita da idade, número de aluno, curso, áreas de interesse e aceitação manual dos Termos e Política de Privacidade.

## 7. Envio real de emails e Scanner QR no Cloudflare

### Variáveis de ambiente para emails (`/api/send-email`)

No painel do Cloudflare, abra o Worker `startpoint` e, em **Settings > Variables and Secrets**, configure (a chave como **Secret**):
- `RESEND_API_KEY`: chave API da sua conta Resend (`https://resend.com`).
- `MAIL_FROM` (opcional): remetente verificado no seu domínio, por exemplo `START POINT AAUMinho <nao-responder@startpoint.pt>`. Sem esta variável é usado `onboarding@resend.dev` apenas para testes.
- `FIREBASE_API_KEY` (opcional): chave pública da app Web Firebase para validação do token `Authorization: Bearer <idToken>`.

O endpoint `/api/send-email` verifica o token Firebase Auth antes de enviar e bloqueia envios para terceiros por utilizadores não administradores. Sem `RESEND_API_KEY`, devolve `503` com `errorCode: 'email-provider-not-configured'` e o frontend tenta a fila `/mail` no Firestore ou avisa honestamente o utilizador.

### Assinatura dos emails

Ao passar para um domínio próprio, mude `DEFAULT_BASE_URL` em `js/email-templates.js`. A assinatura abre o endereço em que o site estiver a correr.

Todos os emails da plataforma terminam com a assinatura START POINT (`buildSignatureHtml` em `js/email-templates.js`). As imagens estão em `assets/email/` e, no envio, `/api/send-email` embute-as como anexos a partir de `api/_email-images.js` (cópia em base64). A assinatura é uma imagem única (`assinatura.png` em PT, `signature.png` em EN). Se trocar uma imagem, atualize os dois sítios.

### Scanner QR com câmara no telemóvel

1. O Scanner QR da sub-aba **Check-in QR** requer ligação segura **HTTPS** (automática no Cloudflare) ou `http://localhost`.
2. O ficheiro `_headers` já define `Permissions-Policy: camera=(self), microphone=(), geolocation=()` e permite `https://cdn.jsdelivr.net` em `script-src` para carregamento on-demand de `qrcode`, `jsQR` e `SheetJS`.
3. Em caso de ausência de câmara ou permissão negada, a equipa de staff pode sempre usar o campo de admissão manual por **número de aluno** (ex.: `A104582`) ou código QR textual.

---

## 8. Publicar no Cloudflare

A plataforma é estática (HTML, CSS e JavaScript modular) e corre no Cloudflare Workers:
- `wrangler.jsonc`: configuração da publicação. O `name` define o endereço (`https://startpoint.<conta>.workers.dev`).
- `.assetsignore`: lista do que é publicado. Uma página nova na raiz tem de ser acrescentada aqui.
- `_headers`: cabeçalhos de segurança, CSP e cache.
- `cloudflare/worker.mjs`: liga `/api/send-email` ao código em `api/send-email.js`.

### Opção A: pelo terminal

Precisa do Node.js 22 ou superior. Na pasta do projeto:

```powershell
npx wrangler login
npx wrangler deploy
npx wrangler secret put RESEND_API_KEY
```

O primeiro comando abre o browser para autorizar a conta. O último pede a chave no terminal e só é preciso uma vez. Para testar no computador antes de publicar: `npx wrangler dev`.

### Opção B: repositório Git

No painel do Cloudflare, em **Workers & Pages**, crie uma aplicação a partir do repositório. Deixe o comando de build vazio e use `npx wrangler deploy` como comando de publicação.

Após o primeiro deploy:
1. Copie o URL final (ex.: `https://startpoint.<conta>.workers.dev`) e adicione-o em **Firebase > Authentication > Settings > Authorized domains**.
2. Confirme que as rotas `/`, `/termos` e `/privacidade` carregam corretamente sem erros na consola do navegador.
3. Confirme que, sem sessão de administrador, o acesso ao separador de administração apresenta a tela de acesso restrito e que qualquer tentativa de escrita sem documento `/admins/{uid}` é recusada pelo Firebase.
