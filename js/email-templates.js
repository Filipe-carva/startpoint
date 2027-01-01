// Templates HTML institucionais de email: START POINT 2.0 (AAUMinho)
// HTML seguro para clientes de email (tabelas + estilos inline), sem emojis e sem travessoes
(function initStartPointEmailTemplates(global) {
  'use strict';

  // Endereco do site. Quando houver dominio proprio, basta mudar esta linha.
  const DEFAULT_BASE_URL = 'https://startpoint-virid.vercel.app';

  function normalizeLang(raw) {
    return String(raw || 'pt').toLowerCase().startsWith('en') ? 'en' : 'pt';
  }

  function escapeHtml(raw) {
    return String(raw === undefined || raw === null ? '' : raw)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw, fallback) {
    const candidate = String(raw || '').trim();
    if (/^https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?([/?#][^\s]*)?$/.test(candidate)) {
      return candidate;
    }
    if (fallback && /^https?:\/\//.test(fallback)) return fallback;
    return DEFAULT_BASE_URL;
  }

  function resolveBaseUrl(link) {
    try {
      if (link && /^https?:\/\//.test(link)) {
        const parsed = new URL(link);
        return parsed.origin;
      }
      if (global.location && /^https?:$/.test(global.location.protocol)) {
        return global.location.origin;
      }
    } catch (_err) {
      // usar fallback institucional
    }
    return DEFAULT_BASE_URL;
  }

  function normalizeInterests(raw) {
    if (Array.isArray(raw)) {
      return raw.map((item) => String(item || '').trim()).filter(Boolean);
    }
    if (typeof raw === 'string' && raw.trim()) {
      return raw.split(',').map((item) => item.trim()).filter(Boolean);
    }
    return [];
  }

  function buildInterestsHtml(interests, lang) {
    if (!interests.length) return '';
    const title = lang === 'en' ? 'Associated areas of interest' : 'Áreas de interesse associadas';
    const rows = interests.map((area) => (
      `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 11px;border-radius:999px;background-color:#eceaf6;color:#362b70;font-size:12px;font-weight:600;font-family:'DM Sans',Arial,sans-serif;">${escapeHtml(area)}</span>`
    )).join('');
    return `
      <tr>
        <td style="padding:4px 0 18px 0;">
          <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;color:#5c557d;font-family:'DM Sans',Arial,sans-serif;">${title}</p>
          <div>${rows}</div>
        </td>
      </tr>`;
  }

  function buildInterestsText(interests, lang) {
    if (!interests.length) return '';
    const label = lang === 'en' ? 'Areas of interest' : 'Áreas de interesse';
    return `\n${label}: ${interests.join(', ')}\n`;
  }

  function buildDetailRowsHtml(details) {
    const valid = (details || []).filter((row) => row && row.label && row.value);
    if (!valid.length) return '';
    const rowsHtml = valid.map((row) => (
      `<tr>
        <td style="padding:8px 12px;border-bottom:1px solid #d6d2ea;font-size:12px;font-weight:700;color:#5c557d;width:36%;font-family:'DM Sans',Arial,sans-serif;">${escapeHtml(row.label)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #d6d2ea;font-size:13px;color:#1b1538;font-family:'DM Sans',Arial,sans-serif;">${escapeHtml(row.value)}</td>
      </tr>`
    )).join('');
    return `
      <tr>
        <td style="padding:0 0 20px 0;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background-color:#f7f6fb;border:1px solid #d6d2ea;border-radius:10px;">
            ${rowsHtml}
          </table>
        </td>
      </tr>`;
  }

  function buildDetailRowsText(details) {
    const valid = (details || []).filter((row) => row && row.label && row.value);
    if (!valid.length) return '';
    return '\n' + valid.map((row) => `${row.label}: ${row.value}`).join('\n') + '\n';
  }

  // ==================== ASSINATURA START POINT ====================
  // So marca, emails institucionais e redes: sem nomes nem telefones.
  // A assinatura e uma imagem unica, para o degrade e o contraste serem iguais em todos os
  // programas de email, incluindo em modo escuro. Os contactos clicaveis ficam no rodape.
  // /api/send-email troca o endereco da imagem por um anexo embutido no envio.
  const SIGNATURE_LINKS = {
    instagram: 'https://www.instagram.com/startpoint.pt/',
    facebook: 'https://www.facebook.com/startpoint.pt/'
  };

  function buildSignatureHtml(lang, baseUrl) {
    const isEn = lang === 'en';
    const file = isEn ? 'signature' : 'assinatura';
    const alt = isEn
      ? 'START POINT. Careers, entrepreneurship and training at AAUMinho. startpoint@aaum.pt, liftoff@aaum.pt'
      : 'START POINT. Emprego, empreendedorismo e formação da AAUMinho. startpoint@aaum.pt, liftoff@aaum.pt';
    return `<a href="${escapeHtml(baseUrl)}" style="text-decoration:none;"><img src="${escapeHtml(baseUrl)}/assets/email/${file}.png" alt="${alt}" width="600" border="0" style="display:block;width:100%;max-width:600px;height:auto;border:0;" /></a>`;
  }

  function resolveAssetBase() {
    return global.location && /^https?:$/.test(global.location.protocol) ? global.location.origin : DEFAULT_BASE_URL;
  }

  function wrapEmailLayout(config, lang) {
    const isEn = lang === 'en';
    const baseUrl = resolveBaseUrl(config.ctaUrl);
    const termsUrl = `${baseUrl}/termos`;
    const privacyUrl = `${baseUrl}/privacidade`;
    const safeCtaUrl = safeUrl(config.ctaUrl, DEFAULT_BASE_URL);
    const safeName = escapeHtml(config.name || (isEn ? 'Student' : 'Estudante'));
    const safeTitle = escapeHtml(config.heading || 'START POINT AAUMinho');
    const safeLead = escapeHtml(config.lead || '');
    const safeNote = config.note ? `<p style="margin:14px 0 0 0;font-size:13px;line-height:1.55;color:#5c557d;font-family:'DM Sans',Arial,sans-serif;">${escapeHtml(config.note)}</p>` : '';
    const safeCtaLabel = escapeHtml(config.ctaLabel || (isEn ? 'Open START POINT platform' : 'Abrir plataforma START POINT'));
    const greeting = isEn ? `Hi ${safeName},` : `Olá ${safeName},`;
    const directLabel = isEn ? 'Direct link:' : 'Ligação direta:';
    const orgLabel = isEn
      ? "Students' Union of the University of Minho (AAUMinho)."
      : 'Associação Académica da Universidade do Minho (AAUMinho).';
    const termsLabel = isEn ? 'Terms and Conditions' : 'Termos e Condições';
    const privacyLabel = isEn ? 'Privacy Policy' : 'Política de Privacidade';
    const interestsBlock = buildInterestsHtml(config.interests || [], lang);
    const detailsBlock = buildDetailRowsHtml(config.details || []);

    return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'pt-PT'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(config.subject || safeTitle)}</title>
  <style>
    @media only screen and (max-width: 480px) {
      .sp-pad { padding-left: 20px !important; padding-right: 20px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f2fa;color:#1b1538;font-family:'DM Sans',Arial,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f4f2fa;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;background-color:#fdfcff;border:1px solid #d6d2ea;border-radius:16px;overflow:hidden;">
          <tr>
            <td class="sp-pad" style="background-color:#362b70;padding:28px 32px;">
              <p style="margin:0 0 6px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;color:#eceaf6;font-family:Montserrat,Arial,sans-serif;">START POINT</p>
              <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:700;color:#f7f6fb;font-family:Montserrat,Arial,sans-serif;">${safeTitle}</h1>
            </td>
          </tr>
          <tr>
            <td class="sp-pad" style="padding:28px 32px 12px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="padding:0 0 12px 0;">
                    <p style="margin:0;font-size:16px;line-height:1.5;font-weight:700;color:#1b1538;font-family:Montserrat,Arial,sans-serif;">${greeting}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 0 18px 0;">
                    <p style="margin:0;font-size:14px;line-height:1.65;color:#3f3863;font-family:'DM Sans',Arial,sans-serif;">${safeLead}</p>
                  </td>
                </tr>
                ${detailsBlock}
                ${interestsBlock}
                <tr>
                  <td style="padding:6px 0 8px 0;">
                    <a href="${escapeHtml(safeCtaUrl)}" style="display:inline-block;padding:13px 22px;border-radius:10px;background-color:#d4324e;color:#fffafc;text-decoration:none;font-size:14px;font-weight:700;font-family:Montserrat,Arial,sans-serif;">${safeCtaLabel}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 0 18px 0;">
                    ${safeNote}
                    <p style="margin:12px 0 0 0;font-size:12px;line-height:1.5;color:#5c557d;font-family:'DM Sans',Arial,sans-serif;">${directLabel} <a href="${escapeHtml(safeCtaUrl)}" style="color:#362b70;text-decoration:underline;">${escapeHtml(safeCtaUrl)}</a></p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;border-top:1px solid #d6d2ea;padding:0;">
              ${buildSignatureHtml(lang, resolveAssetBase())}
            </td>
          </tr>
          <tr>
            <td class="sp-pad" style="background-color:#eceaf6;border-top:1px solid #d6d2ea;padding:18px 32px;">
              <p style="margin:0 0 6px 0;font-size:12px;line-height:1.5;color:#3f3863;font-family:'DM Sans',Arial,sans-serif;"><strong>START POINT 2.0</strong>, ${orgLabel}</p>
              <p style="margin:0;font-size:11px;line-height:1.5;color:#5c557d;font-family:'DM Sans',Arial,sans-serif;">
                <a href="${escapeHtml(termsUrl)}" style="color:#362b70;text-decoration:underline;">${termsLabel}</a>
                &nbsp;|&nbsp;
                <a href="${escapeHtml(privacyUrl)}" style="color:#362b70;text-decoration:underline;">${privacyLabel}</a>
                &nbsp;|&nbsp;
                <a href="mailto:startpoint@aaum.pt" style="color:#362b70;text-decoration:underline;">startpoint@aaum.pt</a>
                &nbsp;|&nbsp;
                <a href="${SIGNATURE_LINKS.instagram}" style="color:#362b70;text-decoration:underline;">Instagram</a>
                &nbsp;|&nbsp;
                <a href="${SIGNATURE_LINKS.facebook}" style="color:#362b70;text-decoration:underline;">Facebook</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  }

  function wrapEmailText(config, lang) {
    const isEn = lang === 'en';
    const baseUrl = resolveBaseUrl(config.ctaUrl);
    const safeCtaUrl = safeUrl(config.ctaUrl, DEFAULT_BASE_URL);
    const greeting = isEn ? `Hi ${config.name || 'Student'},` : `Olá ${config.name || 'Estudante'},`;
    const lines = [
      `START POINT (AAUMinho): ${config.heading}`,
      '',
      greeting,
      '',
      config.lead,
      buildDetailRowsText(config.details || []),
      buildInterestsText(config.interests || [], lang),
      `${config.ctaLabel}: ${safeCtaUrl}`
    ];
    if (config.note) {
      lines.push('', config.note);
    }
    lines.push(
      '',
      'START POINT 2.0, AAUMinho',
      `${isEn ? 'Terms and Conditions' : 'Termos e Condições'}: ${baseUrl}/termos`,
      `${isEn ? 'Privacy Policy' : 'Política de Privacidade'}: ${baseUrl}/privacidade`,
      `${isEn ? 'General' : 'Geral'}: startpoint@aaum.pt | Liftoff: liftoff@aaum.pt`,
      `Instagram: ${SIGNATURE_LINKS.instagram}`,
      `Facebook: ${SIGNATURE_LINKS.facebook}`
    );
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  const TEMPLATE_DEFS = {
    welcome: {
      label: 'Boas-vindas ao registo',
      description: 'Enviado após criação de conta com curso, número de aluno e áreas de interesse.',
      sampleVars: {
        name: 'Inês Ribeiro',
        studentNumber: 'A104582',
        course: 'Engenharia Informática',
        interests: ['Software, Dados e IA', 'Empreendedorismo e Startups'],
        link: `${DEFAULT_BASE_URL}/#internships`
      },
      build(vars, lang) {
        const isEn = lang === 'en';
        const interests = normalizeInterests(vars.interests);
        if (isEn) {
          return {
            subject: 'Welcome to START POINT 2.0 (AAUMinho)',
            heading: 'Your START POINT account is ready',
            name: vars.name || 'Student',
            lead: 'Your academic profile has been created successfully. From now on you will receive alerts for internships, sessions and news tailored to your degree and areas of interest.',
            details: [
              { label: 'Student number', value: vars.studentNumber || 'Not provided' },
              { label: 'Degree', value: vars.course || 'University of Minho' }
            ],
            interests,
            ctaLabel: 'Explore matching internships',
            ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#internships`,
            note: 'You can update your degree, areas of interest and notification preferences at any time under My Account.'
          };
        }
        return {
          subject: 'Bem-vindo à START POINT 2.0 (AAUMinho)',
          heading: 'A tua conta START POINT está pronta',
          name: vars.name || 'Estudante',
          lead: 'O teu perfil académico foi criado com sucesso. A partir de agora vais receber apenas alertas de estágios, sessões e novidades alinhadas com o teu curso e áreas de interesse.',
          details: [
            { label: 'Número de aluno', value: vars.studentNumber || 'Não indicado' },
            { label: 'Curso', value: vars.course || 'Universidade do Minho' }
          ],
          interests,
          ctaLabel: 'Explorar estágios compatíveis',
          ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#internships`,
          note: 'Podes atualizar o teu curso, áreas de interesse e preferências de notificação a qualquer momento em A Minha Conta.'
        };
      }
    },

    internship_match: {
      label: 'Alerta de estágio compatível',
      description: 'Enviado quando uma nova vaga coincide com as áreas de interesse do estudante.',
      sampleVars: {
        name: 'Inês Ribeiro',
        company: 'Bosch',
        role: 'Estágio Curricular: AI & Computer Vision Mobility',
        stipend: '950€ / mês + subsídio de alimentação',
        city: 'Braga',
        interests: ['Software, Dados e IA', 'Engenharia e Indústria 4.0'],
        link: `${DEFAULT_BASE_URL}/#internships`
      },
      build(vars, lang) {
        const isEn = lang === 'en';
        const interests = normalizeInterests(vars.interests || vars.matchedAreas);
        const company = vars.company || (isEn ? 'Partner Company' : 'Empresa Parceira');
        const role = vars.role || (isEn ? 'New internship opportunity' : 'Nova oportunidade de estágio');
        if (isEn) {
          return {
            subject: `New matching internship: ${role} (${company})`,
            heading: 'New opportunity aligned with your profile',
            name: vars.name || 'Student',
            lead: `${company} has published a new opening on the START POINT Internship Board that matches your areas of interest.`,
            details: [
              { label: 'Position', value: role },
              { label: 'Organization', value: company },
              { label: 'Location', value: vars.city || 'Braga and Guimarães' },
              { label: 'Stipend / support', value: vars.stipend || 'See listing' }
            ],
            interests,
            ctaLabel: 'View opening and apply',
            ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#internships`,
            note: 'You received this email because selective internship alerts are enabled in your START POINT profile.'
          };
        }
        return {
          subject: `Novo estágio compatível: ${role} (${company})`,
          heading: 'Nova oportunidade alinhada com o teu perfil',
          name: vars.name || 'Estudante',
          lead: `A entidade ${company} publicou uma nova vaga na Bolsa de Estágios da START POINT que corresponde às tuas áreas de interesse.`,
          details: [
            { label: 'Posição', value: role },
            { label: 'Entidade', value: company },
            { label: 'Localidade', value: vars.city || 'Braga e Guimarães' },
            { label: 'Bolsa / apoio', value: vars.stipend || 'Consultar anúncio' }
          ],
          interests,
          ctaLabel: 'Ver vaga e candidatar-me',
          ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#internships`,
          note: 'Recebeste este email porque ativaste os alertas seletivos de estágio no teu perfil START POINT.'
        };
      }
    },

    activity_registration: {
      label: 'Confirmação de inscrição em atividade',
      description: 'Enviado quando um estudante se inscreve numa sessão, workshop ou mostra.',
      sampleVars: {
        name: 'Inês Ribeiro',
        activityTitle: 'Speed Interviews: Recrutamento Direto',
        date: '20 de outubro de 2026',
        location: 'Pavilhão Desportivo de Gualtar, Braga',
        qrRef: 'SP26-ACT-8F42',
        interests: ['Software, Dados e IA'],
        link: `${DEFAULT_BASE_URL}/#activities`
      },
      build(vars, lang) {
        const isEn = lang === 'en';
        const activityTitle = vars.activityTitle || vars.title || (isEn ? 'Official START POINT activity' : 'Atividade oficial START POINT');
        const qrRef = vars.qrRef || vars.ticketCode || vars.reference || (isEn ? 'Available in your profile' : 'Disponível no perfil');
        if (isEn) {
          return {
            subject: `Registration confirmed: ${activityTitle}`,
            heading: 'Seat reserved in the official program',
            name: vars.name || 'Student',
            lead: 'Your registration has been recorded successfully. Present your check-in reference at the venue to log your attendance in the Academic Passport.',
            details: [
              { label: 'Activity', value: activityTitle },
              { label: 'Date and time', value: vars.date || 'To be confirmed in the program' },
              { label: 'Location', value: vars.location || 'University of Minho' },
              { label: 'QR reference', value: qrRef }
            ],
            interests: normalizeInterests(vars.interests),
            ctaLabel: 'View program and QR ticket',
            ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#activities`,
            note: 'We recommend arriving 10 minutes before the session starts.'
          };
        }
        return {
          subject: `Inscrição confirmada: ${activityTitle}`,
          heading: 'Lugar reservado no programa oficial',
          name: vars.name || 'Estudante',
          lead: 'A tua inscrição foi registada com sucesso. Apresenta a tua referência de acreditação no local indicado para registar a presença no Passaporte Académico.',
          details: [
            { label: 'Atividade', value: activityTitle },
            { label: 'Data e hora', value: vars.date || 'A confirmar no programa' },
            { label: 'Local', value: vars.location || 'Universidade do Minho' },
            { label: 'Referência QR', value: qrRef }
          ],
          interests: normalizeInterests(vars.interests),
          ctaLabel: 'Consultar programa e bilhete QR',
          ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#activities`,
          note: 'Recomendamos chegar 10 minutos antes do início da sessão.'
        };
      }
    },

    project_submission: {
      label: 'Submissão de projeto empreendedor',
      description: 'Confirmação de candidatura ao Startup Point, Liftoff ou Setup Your Idea.',
      sampleVars: {
        name: 'Tiago Mendes',
        projectTitle: 'MinhoGrid Smart Energy',
        program: 'Startup Point x Startup Braga',
        interests: ['Empreendedorismo e Startups', 'Sustentabilidade, Energia e Construção'],
        link: `${DEFAULT_BASE_URL}/#liftoff`
      },
      build(vars, lang) {
        const isEn = lang === 'en';
        const projectTitle = vars.projectTitle || vars.title || (isEn ? 'Entrepreneurship project' : 'Projeto empreendedor');
        const program = vars.program || 'Startup Point / Liftoff AAUMinho';
        if (isEn) {
          return {
            subject: `Project received: ${projectTitle}`,
            heading: 'Project application registered',
            name: vars.name || 'Founding Team',
            lead: 'We have received your project submission. The Liftoff and pre-acceleration teams will review your proposal and get in touch with the next steps.',
            details: [
              { label: 'Project', value: projectTitle },
              { label: 'Program', value: program },
              { label: 'Institutional contact', value: 'liftoff@aaum.pt' }
            ],
            interests: normalizeInterests(vars.interests),
            ctaLabel: 'Visit Liftoff office',
            ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#liftoff`,
            note: 'If you wish to update the description or add team members, please reach out via liftoff@aaum.pt.'
          };
        }
        return {
          subject: `Projeto recebido: ${projectTitle}`,
          heading: 'Candidatura de projeto registada',
          name: vars.name || 'Equipa Empreendedora',
          lead: 'Recebemos a submissão do teu projeto. A equipa do Liftoff e dos programas de pré-aceleração irá analisar a proposta e entrar em contacto com os próximos passos.',
          details: [
            { label: 'Projeto', value: projectTitle },
            { label: 'Programa', value: program },
            { label: 'Contacto institucional', value: 'liftoff@aaum.pt' }
          ],
          interests: normalizeInterests(vars.interests),
          ctaLabel: 'Visitar gabinete Liftoff',
          ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#liftoff`,
          note: 'Caso pretendas atualizar a descrição ou juntar membros à equipa, responde através de liftoff@aaum.pt.'
        };
      }
    },

    employer_inquiry: {
      label: 'Pedido de presença empresarial',
      description: 'Confirmação automática para empresas que submetem interesse em Braga ou Guimarães.',
      sampleVars: {
        name: 'Mariana Lopes',
        company: 'dstgroup',
        modality: 'Mostra Empresarial Braga e Guimarães',
        interests: ['Engenharia e Indústria 4.0', 'Sustentabilidade, Energia e Construção'],
        link: `${DEFAULT_BASE_URL}/#companies`
      },
      build(vars, lang) {
        const isEn = lang === 'en';
        const company = vars.company || (isEn ? 'Partner Organization' : 'Entidade Parceira');
        if (isEn) {
          return {
            subject: `Company inquiry received: ${company}`,
            heading: 'Thank you for your interest in START POINT',
            name: vars.name || vars.contact || 'Recruitment Team',
            lead: 'Your partnership and exhibition inquiry has been registered by the AAUMinho team. We will get back to you shortly with available options for Braga and Guimarães.',
            details: [
              { label: 'Organization', value: company },
              { label: 'Requested modality', value: vars.modality || 'Company Fair / Internship Board' },
              { label: 'Contact email', value: 'startpoint@aaum.pt' }
            ],
            interests: normalizeInterests(vars.interests),
            ctaLabel: 'View organizations and partners',
            ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#companies`,
            note: 'This email serves as confirmation that your inquiry has been received.'
          };
        }
        return {
          subject: `Pedido empresarial recebido: ${company}`,
          heading: 'Obrigado pelo interesse na START POINT',
          name: vars.name || vars.contact || 'Equipa de Recrutamento',
          lead: 'O pedido de presença e parceria empresarial foi registado pela equipa da AAUMinho. Entraremos em contacto em breve com as modalidades disponíveis para Braga e Guimarães.',
          details: [
            { label: 'Entidade', value: company },
            { label: 'Modalidade pretendida', value: vars.modality || 'Mostra Empresarial / Bolsa de Estágios' },
            { label: 'Email de contacto', value: 'startpoint@aaum.pt' }
          ],
          interests: normalizeInterests(vars.interests),
          ctaLabel: 'Ver entidades e parcerias',
          ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#companies`,
          note: 'Este email serve como comprovativo de receção do vosso pedido.'
        };
      }
    },

    passport_benefit: {
      label: 'Benefício do Passaporte Académico',
      description: 'Comprovativo de desbloqueio ou resgate de privilégio AAUMinho com código.',
      sampleVars: {
        name: 'Inês Ribeiro',
        benefitTitle: 'Retrato Profissional Executivo (LinkedIn)',
        code: 'SP26-PASS-4C91',
        interests: ['Software, Dados e IA', 'Empreendedorismo e Startups'],
        link: `${DEFAULT_BASE_URL}/#passport`
      },
      build(vars, lang) {
        const isEn = lang === 'en';
        const benefitTitle = vars.benefitTitle || vars.title || (isEn ? 'AAUMinho Benefit' : 'Benefício AAUMinho');
        const code = vars.code || 'SP26-PASS-0000';
        if (isEn) {
          return {
            subject: `Benefit reserved: ${benefitTitle}`,
            heading: 'Academic Passport voucher',
            name: vars.name || 'Student',
            lead: 'Your START POINT Academic Passport benefit has been successfully reserved. Keep the code below to validate it with the AAUMinho team at the venue.',
            details: [
              { label: 'Benefit', value: benefitTitle },
              { label: 'Validation code', value: code },
              { label: 'Issued by', value: 'AAUMinho Academic Passport' }
            ],
            interests: normalizeInterests(vars.interests),
            ctaLabel: 'Open my Passport',
            ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#passport`,
            note: 'In-person benefits are subject to venue opening hours in Gualtar or Guimarães.'
          };
        }
        return {
          subject: `Benefício reservado: ${benefitTitle}`,
          heading: 'Comprovativo do Passaporte Académico',
          name: vars.name || 'Estudante',
          lead: 'O teu benefício do Passaporte Académico START POINT foi reservado com sucesso. Guarda o código abaixo para validação junto da equipa da AAUMinho no recinto.',
          details: [
            { label: 'Benefício', value: benefitTitle },
            { label: 'Código de validação', value: code },
            { label: 'Emissão', value: 'Passaporte Académico AAUMinho' }
          ],
          interests: normalizeInterests(vars.interests),
          ctaLabel: 'Abrir o meu Passaporte',
          ctaUrl: vars.link || `${DEFAULT_BASE_URL}/#passport`,
          note: 'Os benefícios presenciais estão sujeitos ao horário de funcionamento do recinto em Gualtar ou Guimarães.'
        };
      }
    }
  };

  function listTypes() {
    return Object.keys(TEMPLATE_DEFS).map((type) => ({
      type,
      label: TEMPLATE_DEFS[type].label,
      description: TEMPLATE_DEFS[type].description,
      sampleVars: JSON.parse(JSON.stringify(TEMPLATE_DEFS[type].sampleVars))
    }));
  }

  function render(type, vars) {
    const key = TEMPLATE_DEFS[type] ? type : 'welcome';
    const def = TEMPLATE_DEFS[key];
    const safeVars = vars && typeof vars === 'object' ? vars : def.sampleVars;
    const lang = normalizeLang(safeVars.lang);
    const config = def.build(safeVars, lang);
    const html = wrapEmailLayout(config, lang);
    const text = wrapEmailText(config, lang);
    const toEmail = String(safeVars.email || safeVars.to || '').trim();
    const mailtoUrl = `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(config.subject)}&body=${encodeURIComponent(text)}`;
    return {
      type: key,
      lang,
      subject: config.subject,
      html,
      text,
      mailtoUrl
    };
  }

  global.StartPointEmailTemplates = {
    render,
    listTypes,
    buildSignatureHtml
  };
})(window);
