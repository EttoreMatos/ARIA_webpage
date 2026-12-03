/* Lightweight client-side i18n for the static Render site. */
(function () {
    'use strict';

    const STORAGE_KEY = 'aria_locale';
    const locales = { pt: 'pt-BR', en: 'en-US' };
    const translations = {
        // ── Textos da landing (site2) ──
        "Seu Discord ganha alma quando a": "Your Discord comes alive when",
        "chega": "arrives",
        "A raposa que mora no seu Discord": "The fox that lives in your Discord",
        "Eu converso como amiga, lembro do fio e, se você disser o tema, monto categorias, canais e cargos. Moderação, lembretes e call, tudo no mesmo lugar. 🦊💜": "I chat like a friend, remember the thread and, if you give me a theme, I build categories, channels and roles. Moderation, reminders and calls, all in one place. 🦊💜",
        "Converso, monto o servidor e fico no chat com você 🦊💜": "I chat, build your server and hang out with you in the chat 🦊💜",
        "Grátis para começar · sem cartão para me adicionar": "Free to start · no card needed to add me",
        "Conversa com memória": "Chat with memory",
        "Montagem de servidor": "Server setup",
        "Moderação com confirmação": "Moderation with confirmation",
        "Lembretes na DM": "Reminders in DMs",
        "XP e placar": "XP and leaderboard",
        "Boas-vindas": "Welcome messages",
        "Embeds e tickets": "Embeds and tickets",
        "Feita para a rotina do seu servidor": "Made for your server’s daily routine",
        "Eu cuido da parte chata.": "I handle the boring part.",
        "Você cuida da comunidade.": "You take care of the community.",
        "Cada recurso aparece onde a conversa acontece: dentro do Discord, do jeitinho que a ARIA responde de verdade.": "Every feature shows up where the conversation happens: inside Discord, exactly how ARIA really replies.",
        "Conversas inteligentes": "Smart conversations",
        "Papo de amiga, com memória de verdade.": "Friendly chat, with real memory.",
        "Eu leio a intenção, puxo o fio e respondo curto. Sem palestra. Sem cara de atendente.": "I read what you mean, pick up the thread and reply short. No lectures. No customer-service vibe.",
        "Contexto do histórico quando você deixa": "Chat history context when you allow it",
        "Tom leve, afiado e bem brasileiro": "Light, sharp and very Brazilian tone",
        "geral": "general",
        "Hoje às 21:04": "Today at 21:04",
        "aria o dia foi um caos e eu ainda tenho prova amanhã": "aria, today was chaos and I still have an exam tomorrow",
        "poxa, que peso… respira um segundo": "oh no, that is heavy… take a breath",
        "quer que eu te lembre da prova amanhã cedo? (´｡• ᵕ •｡`)": "want me to remind you about the exam early tomorrow? (´｡• ᵕ •｡`)",
        "XP e ranking": "XP and ranking",
        "Atividade que vira motivo para voltar.": "Activity that gives people a reason to come back.",
        "O progresso aparece no Discord com a mesma cara do comando": "Progress shows up in Discord looking just like the command",
        ": campos, barra e avatar.": ": fields, bar and avatar.",
        "mostra XP e nível": "shows XP and level",
        "destaca o top 10": "highlights the top 10",
        "você": "you",
        "usou": "used",
        "Progresso": "Progress",
        "✦ Nível 12": "✦ Level 12",
        "@você": "@you",
        "XP": "XP",
        "Nível": "Level",
        "Pequenas tarefas, resolvidas no próprio chat.": "Small tasks, handled right in the chat.",
        "Peça um lembrete falando comigo. Eu mostro a prévia e você confirma no botão": "Ask me for a reminder in chat. I show a preview and you confirm with the button",
        "Criar": "Create",
        "Lembretes por conversa, sem decorar comando": "Reminders by chatting, no commands to memorize",
        "e tickets": "and tickets",
        "Hoje às 18:40": "Today at 18:40",
        "aria me lembra amanhã às 9h de estudar, na dm": "aria remind me tomorrow at 9am to study, in DM",
        "Amanhã às 9h, na sua DM: estudar.": "Tomorrow at 9am, in your DM: study.",
        "✓ Criar": "✓ Create",
        "✕ Cancelar": "✕ Cancel",
        "Intervenções claras quando o canal precisa.": "Clear interventions when the channel needs them.",
        "Avisos, limpeza e tranca do canal saem com confirmação amarela, do jeito que a staff já conhece no Discord.": "Warnings, cleanup and channel locks come with a yellow confirmation, just like staff already know from Discord.",
        "registra advertências": "logs warnings",
        "e": "and",
        "seguram o ritmo": "keep the pace",
        "⚠ Confirmar aviso": "⚠ Confirm warning",
        "Aplicar aviso em @membro?": "Apply warning to @member?",
        "Motivo: flood no #geral": "Reason: flood in #general",
        "✓ Confirmar": "✓ Confirm",
        "Um tema vira um servidor organizado.": "A theme becomes an organized server.",
        "Diga a ideia e eu monto a estrutura. Se quiser mudar de rumo, você tem reversão e backup da configuração.": "Tell me the idea and I build the structure. If you want to change course, you have rollback and a configuration backup.",
        "cria a base por tema": "builds the base by theme",
        "deixam você no controle": "keep you in control",
        "Servidor": "Server",
        "Proposta · Comunidade da raposa": "Proposal · Fox community",
        "Categorias, canais e cargos prontos a partir do tema que você pediu.": "Categories, channels and roles ready from the theme you asked for.",
        "✦ Categorias (3) ✦": "✦ Categories (3) ✦",
        "🦊 COMEÇE AQUI": "🦊 START HERE",
        "· 2 texto · 0 voz": "· 2 text · 0 voice",
        "💜 COMUNIDADE": "💜 COMMUNITY",
        "· 3 texto · 1 voz": "· 3 text · 1 voice",
        "🎮 JOGOS": "🎮 GAMES",
        "· 2 texto · 2 voz": "· 2 text · 2 voice",
        "Backup automático antes de aplicar": "Automatic backup before applying",
        "✓ Confirmar e Aplicar": "✓ Confirm and Apply",
        "Por dentro do chat": "Inside the chat",
        "Cada ferramenta com cara de Discord.": "Every tool looks like Discord.",
        "Nada de painel externo. Você vê exatamente o que a sua comunidade vai ver.": "No external panel. You see exactly what your community will see.",
        "Escreve de um lado, vê do outro.": "Write on one side, see on the other.",
        "Preencha título, texto e cor, e confira a embed antes de postar no canal.": "Fill in the title, text and color, and check the embed before posting it in the channel.",
        "Título": "Title",
        "Texto": "Text",
        "Cor": "Color",
        "Bem-vindo ao servidor": "Welcome to the server",
        "Escolha seus cargos abaixo e leia as regras antes de conversar.": "Pick your roles below and read the rules before chatting.",
        "Escolher cargos": "Choose roles",
        "Aceitar regras": "Accept rules",
        "Quem mais aparece no chat.": "Who shows up the most in the chat.",
        "Ranking de XP com medalha, nível e a sua posição.": "XP ranking with medals, level and your position.",
        "✦ Ranking de XP": "✦ XP Ranking",
        "· 4.210 XP · nv. 18": "· 4,210 XP · lv. 18",
        "🥈 Rafa · 3.980 XP · nv. 17": "🥈 Rafa · 3,980 XP · lv. 17",
        "🥉 Bia · 3.610 XP · nv. 16": "🥉 Bia · 3,610 XP · lv. 16",
        "· 3.100 XP · nv. 15": "· 3,100 XP · lv. 15",
        "Você está na posição #4": "You are in position #4",
        "Lembretes": "Reminders",
        "Te chama na DM, no horário.": "Pings you in DMs, right on time.",
        "Peça no chat e eu aviso em particular.": "Ask in the chat and I'll let you know in private.",
        "ARIA · mensagem direta": "ARIA · direct message",
        "⏰ Lembrete: estudar. Você pediu pra eu te chamar agora.": "⏰ Reminder: study. You asked me to ping you now.",
        "Eu entro na call com vocês.": "I join the call with you.",
        "Peça pra eu entrar no canal de voz e eu chego na hora. Saio quando você mandar.": "Ask me to join the voice channel and I arrive right away. I leave when you say so.",
        "Estudo com a galera": "Study with the crew",
        "ARIA está na call ·": "ARIA is in the call ·",
        "falando agora": "speaking now",
        "Tudo em um": "All in one",
        "Um atalho para cada frente.": "A shortcut for every area.",
        "Escolha uma categoria e eu levo você direto para os comandos correspondentes.": "Pick a category and I take you straight to the matching commands.",
        "Informações da ARIA e do servidor": "ARIA and server information",
        "Conversas privadas comigo": "Private chats with me",
        "Controle do seu contexto": "Control your context",
        "Rotinas do dia a dia": "Everyday routines",
        "Mini-jogos no chat": "Mini-games in the chat",
        "Ferramentas para a equipe": "Tools for the team",
        "Controles de call": "Call controls",
        "Níveis e placar": "Levels and leaderboard",
        "Automação da comunidade": "Community automation",
        "🔧 Geral": "🔧 General",
        "💬 Tópico": "💬 Topic",
        "🧠 Histórico": "🧠 History",
        "🛠️ Utilidades": "🛠️ Utilities",
        "🎉 Diversão": "🎉 Fun",
        "🛡️ Moderação": "🛡️ Moderation",
        "🎙️ Voz": "🎙️ Voice",
        "📈 Economia": "📈 Economy",
        "peça um lembrete informando data, hora e o que será lembrado; confirme em": "ask for a reminder with the date, time and what to remember; confirm with",
        "e pronto.": "and done.",
        "Para começar": "Getting started",
        "quer testar, falar comigo no dia a dia e usar XP de graça.": "want to try it, chat with me every day and use XP for free.",
        "mensagens de IA por servidor — ao estourar, 72h sem IA": "AI messages per server — when you hit the limit, 72h without AI",
        "Histórico de até": "Chat history up to",
        "mensagens": "messages",
        "Para você": "For you",
        "você fala bastante comigo e quer utilidades e jogos sem o limite do Free.": "you talk to me a lot and want utilities and games without the Free limit.",
        "/mês por usuário": "/month per user",
        "Mensagens de IA": "AI messages",
        "ilimitadas": "unlimited",
        "Contexto de até": "Context up to",
        "Para sua comunidade": "For your community",
        "quer que todos os membros me usem sem limite e que os admins tenham minhas ferramentas de automação.": "want all members to use me without limits and admins to have my automation tools.",
        "/mês por servidor": "/month per server",
        "Benefícios": "Benefits",
        "pra": "for",
        "todos": "all",
        "os membros": "members",
        "IA": "AI",
        "ilimitada": "unlimited",
        "no servidor": "on the server",
        "Compare sem pegadinha": "Compare with no catches",
        "O que muda em cada plano": "What changes in each plan",
        "Inclui": "Includes",
        "Utilidades Premium e moderação": "Premium utilities and moderation",
        "Benefícios Premium para todos no servidor": "Premium benefits for everyone on the server",
        "Montagem, backup, restauração e reversão": "Setup, backup, restore and rollback",
        "Sem letra miúda": "No fine print",
        "Perguntas que aparecem antes de adicionar.": "Questions people ask before adding me.",
        "Posso usar a ARIA sem assinar?": "Can I use ARIA without subscribing?",
        "Sim. O ARIA Free inclui 6 mensagens de IA por servidor, histórico de até 12 mensagens, comandos gerais, histórico básico e XP. Ao estourar o limite, ficam 72h sem IA.": "Yes. ARIA Free includes 6 AI messages per server, chat history of up to 12 messages, general commands, basic history and XP. When you hit the limit, there are 72h without AI.",
        "Qual a diferença entre Premium e Server?": "What is the difference between Premium and Server?",
        "ARIA Premium acompanha a sua conta em qualquer servidor onde eu estiver. ARIA Server libera os benefícios Premium para todos os membros de um servidor e adiciona as ferramentas de automação para administradores.": "ARIA Premium follows your account to any server where I am. ARIA Server unlocks Premium benefits for every member of a server and adds automation tools for administrators.",
        "Como funciona a cobrança?": "How does billing work?",
        "A assinatura é mensal, por cartão, pelo Asaas, com renovação automática.": "The subscription is monthly, by card, through Asaas, with automatic renewal.",
        "O que acontece se eu cancelar?": "What happens if I cancel?",
        "O acesso segue até o fim do período já pago. Depois, a conta volta ao ARIA Free sem apagar histórico nem configurações.": "Access continues until the end of the period already paid. Afterwards, the account returns to ARIA Free without deleting history or settings.",
        "E se o pagamento atrasar?": "What if the payment is late?",
        "Em status": "In status",
        ", o acesso Premium pode continuar até o fim do período atual.": ", Premium access may continue until the end of the current period.",
        "Como controlar meu histórico?": "How do I control my history?",
        "Você pode consultar com": "You can check with",
        "e alterar o PIN com": "and change the PIN with",
        "Pronta para entrar no chat": "Ready to join the chat",
        "Seu Discord não precisa de mais uma aba aberta.": "Your Discord doesn't need one more open tab.",
        "Me adicione e começa pelo básico. A configuração fica dentro do lugar em que sua comunidade já está.": "Add me and start with the basics. The setup lives right where your community already is.",
        "Grátis para adicionar · sem cartão": "Free to add · no card",
        "Uma raposa para organizar, moderar e animar o seu Discord.": "A fox to organize, moderate and liven up your Discord.",
        "Produto": "Product",
        "Comunidade": "Community",
        "Legal": "Legal",
        "Sua conta agora é": "Your account is now",
        "O que eu faço no seu servidor": "What I do on your server",
        "Prévia de conversa com a ARIA": "ARIA chat preview",
        "Prévia do /nivel no Discord": "/nivel preview in Discord",
        "Prévia de lembrete da ARIA": "ARIA reminder preview",
        "Prévia do /aviso aplicar no Discord": "/aviso aplicar preview in Discord",
        "Prévia de /servidor montar": "Preview of /servidor montar",
        "Comparação de planos": "Plan comparison",
        "ARIA, a raposa assistente": "ARIA, the assistant fox",
        "Checkout Asaas": "Asaas checkout",
        "Assinatura mensal via Asaas (cartão), com renovação automática. Se cancelar no site, o acesso segue até o fim do período já pago; depois volta pro ARIA Free sem apagar histórico nem configs. Se o pagamento atrasar (": "Monthly subscription via Asaas (card), with automatic renewal. If you cancel on the website, access continues until the end of the period already paid; afterwards it returns to ARIA Free without deleting history or settings. If the payment is late (",
        ", apagar com": ", delete with",
        "Hoje às 15:10": "Today at 15:10",
        "Hoje às 16:02": "Today at 16:02",
        "Hoje às 14:32": "Today at 14:32",
        "), o Premium pode seguir até o fim do período atual.": "), Premium may continue until the end of the current period.",
        'ARIA — Assistente inteligente para Discord': 'ARIA — Intelligent assistant for Discord',
        'A companhia de IA que deixa seu Discord mais vivo: conversa com contexto, utilidades, moderação e muito mais.':
            'The AI companion that brings your Discord to life with context, utilities, moderation and more.',
        'Agradecimentos — ARIA': 'Acknowledgments — ARIA',
        'Linguagens, bibliotecas e serviços que tornam a ARIA possível.':
            'Languages, libraries and services that make ARIA possible.',
        'Agradecimentos': 'Acknowledgments',
        'Linguagens': 'Languages',
        'Bibliotecas — bot': 'Bot libraries',
        'Bibliotecas — API': 'API libraries',
        'Site': 'Website',
        'Serviços': 'Services',
        'Obrigado a todo mundo por trás dessas libs e serviços. Sem vocês a ARIA não existiria — e eu também não teria como fazer isso ser possível no Discord.':
            'Thank you to everyone behind these libraries and services. Without you, ARIA would not exist — and I could not make this possible on Discord.',
        'Voltar ao site': 'Back to website',
        'Política de Privacidade': 'Privacy Policy',
        'Como eu cuido dos seus dados': 'How I handle your data',
        'Versão: 05/10/2026 · clara, direta e sem juridiquês desnecessário.':
            'Version: 10/05/2026 · clear, direct and without unnecessary legalese.',
        'Escopo': 'Scope',
        'O que eu posso guardar': 'What I may store',
        'Pra que eu uso': 'What I use it for',
        'Serviços externos': 'External services',
        'Base legal': 'Legal basis',
        'Retenção e exclusão': 'Retention and deletion',
        'Segurança': 'Security',
        'Seus direitos': 'Your rights',
        'Um pedido de amiga': 'A small request',
        'Alterações': 'Changes',
        'Contato': 'Contact',
        'Termos de Serviço': 'Terms of Service',
        'As regrinhas do nosso uso': 'The rules for using ARIA',
        'Aceitação': 'Acceptance',
        'O que eu ofereço': 'What I offer',
        'Uso permitido': 'Permitted use',
        'Planos, pagamentos e cancelamento': 'Plans, payments and cancellation',
        'Comandos, planos e permissões Discord': 'Commands, plans and Discord permissions',
        'Disponibilidade e precisão': 'Availability and accuracy',
        'Seu conteúdo': 'Your content',
        'Limitação de responsabilidade': 'Limitation of liability',
        'Suspensão': 'Suspension',
        'Lei aplicável': 'Applicable law',
        'Esta política explica como eu, a ARIA, trato seus dados quando você usa meus comandos, me menciona, conversa comigo, usa voz, envia anexos, abre tickets ou assina Aria Premium / Aria Server no Discord e no site.':
            'This policy explains how I, ARIA, handle your data when you use my commands, mention me, chat with me, use voice, send attachments, open tickets or subscribe to Aria Premium / Aria Server on Discord and the website.',
        'Eu vivo no Discord, então o uso também depende das regras e da infraestrutura do Discord e de serviços externos (IA, voz, mídia, busca e pagamentos com Asaas).':
            'I live on Discord, so use also depends on Discord rules and infrastructure and on external services (AI, voice, media, search and Asaas payments).',
        'Eu não vendo seus dados. Pra funcionar, posso enviar o necessário a serviços de IA, voz, busca, mídia, hospedagem, banco de dados, Discord e Asaas — só pra cumprir o pedido, garantir segurança ou atender obrigações legais.':
            'I do not sell your data. To operate, I may send what is necessary to AI, voice, search, media, hosting, database, Discord and Asaas services — only to fulfill your request, keep things safe or meet legal obligations.',
        'Você pode pedir acesso, correção, informação, exclusão ou bloqueio, conforme a legislação (incluindo a LGPD). Às vezes eu preciso confirmar sua identidade.':
            'You may request access, correction, information, deletion or restriction as allowed by law (including the LGPD). I may sometimes need to verify your identity.',
        'Ao me usar (no Discord e neste site), você concorda com estes Termos e com a Política de Privacidade. Se não concordar, é só parar de me usar — sem drama.':
            'By using me (on Discord and this website), you agree to these Terms and the Privacy Policy. If you disagree, simply stop using me.',
        'Posso ficar offline por manutenção ou falhas de terceiros. Às vezes eu troco as patinhas — revise respostas importantes antes de decidir.':
            'I may go offline for maintenance or third-party failures. I can sometimes get things wrong — review important answers before making decisions.',
        'O que você envia continua seu. Ao interagir, você autoriza o processamento técnico pra eu cumprir o pedido.':
            'What you send remains yours. By interacting, you authorize the technical processing needed to fulfill your request.',
        'Regidos pela legislação brasileira aplicável.':
            'These terms are governed by applicable Brazilian law.',
        'Início': 'Home',
        'Recursos': 'Features',
        'Comandos': 'Commands',
        'Planos': 'Plans',
        'Jurídico': 'Legal',
        'Entrar com Discord': 'Sign in with Discord',
        'Entrar': 'Sign in',
        'Cancelar plano': 'Cancel plan',
        'Sair': 'Sign out',
        'Usuário': 'User',
        'Conta': 'Account',
        'Abrir menu': 'Open menu',
        'Fechar menu': 'Close menu',
        'Aguardando autenticação': 'Waiting for authentication',
        'Conclua o login com Discord na nova aba. Esta página atualiza automaticamente.':
            'Complete Discord sign-in in the new tab. This page updates automatically.',
        'Cancelar': 'Cancel',
        'Fechar': 'Close',
        'Escolha o servidor': 'Choose a server',
        'Selecione um servidor onde você tem permissão de administrador.':
            'Select a server where you have administrator permission.',
        'Nenhum servidor com permissão de administrador encontrado.':
            'No server with administrator permission was found.',
        'Adicione a ARIA': 'Add ARIA',
        'Abra o Discord, adicione a ARIA ao servidor escolhido e volte aqui.':
            'Open Discord, add ARIA to the selected server, and come back here.',
        'Abrir Discord novamente': 'Open Discord again',
        'Já adicionei': 'I already added it',
        'Conheça a': 'Meet',
        'Sou a ARIA (Automated response & Interaction Assistant), a bot de Discord que monta, modera e anima seu servidor — e ainda faço muito mais que a maioria dos bots por aí. Dá uma olhada em tudo que eu faço aí embaixo 🦊💜':
            'I am ARIA (Automated response & Interaction Assistant), the Discord bot that builds, moderates and brings your server to life — and does much more than most bots. Take a look below 🦊💜',
        'Adicionar ao Discord': 'Add to Discord',
        'Servidor Oficial': 'Official Server',
        'Imagem da ARIA': 'ARIA image',
        'Ilustração da ARIA: raposa laranja de moletom acenando': 'ARIA illustration: orange fox in a sweater, waving',
        'ARIA, a raposa assistente do Discord, em banner laranja e roxo': 'ARIA, the Discord assistant fox, on an orange and purple banner',
        'Pular para o conteúdo': 'Skip to content',
        // ── Round 4: barra de voto, rating popup e cookies ──
        "Avalie a ARIA no top.gg": "Rate ARIA on top.gg",
        "Avalie-nos no top.gg": "Rate us on top.gg",
        "Se você já usou a ARIA, avalie-nos no top.gg": "If you've already used ARIA, rate us on top.gg",
        "Cada avaliação ajuda outras pessoas a encontrarem a ARIA. Leva só um clique! 🦊": "Every rating helps other people find ARIA. It only takes a click! 🦊",
        "Votar no top.gg": "Vote on top.gg",
        "Como foi me adicionar?": "How was adding me?",
        "Escolha uma nota. Leva um segundo.": "Pick a rating. It only takes a second.",
        "A Aria entrou em “{name}”. Como foi a experiência?": "Aria joined “{name}”. How was the experience?",
        "Avaliação em estrelas": "Star rating",
        "1 estrela": "1 star",
        "2 estrelas": "2 stars",
        "3 estrelas": "3 stars",
        "4 estrelas": "4 stars",
        "5 estrelas": "5 stars",
        "Péssimo": "Awful",
        "Ruim": "Poor",
        "Ok": "Okay",
        "Bom": "Good",
        "Excelente": "Excellent",
        "Enviar": "Submit",
        "Enviando…": "Sending…",
        "Pronto": "Done",
        "Agora não": "Not now",
        "Obrigada pela nota!": "Thanks for the rating!",
        "Avalie-nos no top.gg também": "Rate us on top.gg too",
        "Não deu pra enviar a nota agora. Tenta de novo em instantes.": "Couldn't send the rating right now. Try again in a moment.",
        "Onde adicionar a ARIA?": "Where should ARIA join?",
        "Escolha um servidor em que você é administrador para adicionar a ARIA.": "Pick a server you administer to add ARIA.",
        "A ARIA ainda não está em “{name}”. Abra o Discord, adicione-a e volte aqui.": "ARIA isn’t in “{name}” yet. Open Discord, add her, then come back here.",
        "A ARIA já está nesse servidor.": "ARIA is already in that server.",
        "ARIA adicionada ao servidor.": "ARIA was added to the server.",
        "Entre com Discord para escolher o servidor e adicionar a ARIA.": "Sign in with Discord to pick a server and add ARIA.",
        "Login concluído. Escolha o servidor para adicionar a ARIA.": "Login complete. Pick a server to add ARIA.",
        "Aviso de cookies": "Cookie notice",
        "Este site usa cookies": "This site uses cookies",
        "Usamos só cookies essenciais: manter seu login e lembrar o idioma. Nada de rastreio nem anúncios. Pode ser assim?": "We only use essential cookies: keeping you logged in and remembering your language. No tracking or ads. Is that okay?",
        "Ler a privacidade": "Read the privacy policy",
        "Recusar": "Decline",
        "Aceitar": "Accept",
        "Os cookies ficaram tristes por serem rejeitados :(": "The cookies are sad about being rejected :(",
        "Eu não ligo pra eles": "I don't care about them",
        "Cookie triste": "Sad cookie",
        // ── Round 3: copy coerente, menções e seções ──
        "Papo natural, com memória de verdade.": "Natural chat, with real memory.",
        "Eu entendo o que você quer dizer, retomo o fio da conversa e respondo direto, sem sermão nem cara de atendente.": "I get what you mean, pick the thread back up and reply directly, with no lectures or customer-service vibe.",
        "Contexto do histórico, quando você permite": "Chat history context, when you allow it",
        "Tom leve e natural, em português do Brasil": "Light, natural tone, in Brazilian Portuguese",
        "Seu progresso aparece no Discord com o mesmo formato do comando": "Your progress shows up in Discord in the same format as the command",
        "Tarefas do dia a dia, resolvidas no chat.": "Everyday tasks, handled in chat.",
        "Peça um lembrete em linguagem natural. A ARIA mostra uma prévia e você confirma no botão": "Ask for a reminder in plain language. ARIA shows a preview and you confirm with the",
        "Moderação com confirmação em cada ação.": "Moderation with confirmation for every action.",
        "Avisos, limpeza e trancamento de canal pedem confirmação antes de executar, como a equipe já faz no Discord.": "Warnings, cleanup and channel locks ask for confirmation first, just like your team already does in Discord.",
        "Diga a ideia e a ARIA monta a estrutura. Se quiser mudar de rumo, você reverte ou restaura um backup da configuração.": "Tell us the idea and ARIA builds the structure. If you want to change course, you can revert or restore a settings backup.",
        "Cada recurso aparece onde a conversa acontece, dentro do Discord.": "Every feature shows up where the conversation happens, inside Discord.",
        "Sem painel externo: você vê exatamente o que a comunidade vê.": "No external panel: you see exactly what your community sees.",
        "Monte a embed e veja o resultado ao lado.": "Build the embed and see the result next to it.",
        "Preencha título, texto e cor. A prévia mostra como a mensagem vai aparecer no canal.": "Fill in title, text and color. The preview shows how the message will look in the channel.",
        "Ranking de XP com medalhas, nível e a sua posição.": "XP ranking with medals, level and your position.",
        "Lembretes na sua DM, no horário.": "Reminders in your DMs, on time.",
        "Peça no chat e a ARIA avisa em particular.": "Ask in chat and ARIA reaches out privately.",
        "A ARIA entra na call com vocês.": "ARIA joins the call with you.",
        "Peça para a ARIA entrar no canal de voz. Ela sai quando você mandar.": "Ask ARIA to join the voice channel. She leaves when you say so.",
        "Encontre os comandos por categoria.": "Find commands by category.",
        "Escolha uma categoria e veja os comandos correspondentes.": "Pick a category and see the matching commands.",
        "Comandos da ARIA": "ARIA commands",
        "Comece grátis. Assine para liberar mais para você ou para o servidor inteiro.": "Start for free. Subscribe to unlock more for you or for the whole server.",
        "Para conhecer a ARIA, conversar um pouco e usar o básico sem pagar nada.": "To get to know ARIA, chat a bit and use the basics for free.",
        "Ideal se…": "Ideal if…",
        "você quer testar a ARIA e conversar no dia a dia sem pagar.": "you want to try ARIA and chat day to day for free.",
        "Assinatura individual: os benefícios valem em qualquer servidor onde a ARIA estiver.": "Individual subscription: the benefits work on any server where ARIA is.",
        "você conversa bastante com a ARIA e quer utilidades e jogos sem o limite do Free.": "you chat a lot with ARIA and want utilities and games without the Free limit.",
        "Assinatura da comunidade: libera o Premium para todos os membros deste servidor.": "Community subscription: unlocks Premium for every member of this server.",
        "a comunidade quer usar a ARIA sem limite e os admins precisam das ferramentas de automação.": "the community wants to use ARIA without limits and admins need the automation tools.",
        "Diferença do ARIA Premium: cobre o servidor inteiro e libera as ferramentas de admin. Se é só para você, o ARIA Premium já resolve.": "ARIA Premium difference: covers the whole server and unlocks admin tools. If it's just for you, ARIA Premium is enough.",
        "Perguntas frequentes.": "Frequently asked questions.",
        "Comandos disponíveis": "Available commands",
        "Uma raposa que fica no seu chat: converso como amiga, lembro do fio quando você permite e ajudo a organizar o servidor sem tirar ninguém do Discord.": "A fox who lives in your chat: I chat like a friend, remember the thread when you allow it, and help organize the server without pulling anyone out of Discord.",
        "Adicione a ARIA e comece pelo básico. A configuração fica no mesmo lugar em que sua comunidade já conversa.": "Add ARIA and start with the basics. The setup lives where your community already chats.",
        "Aplicar aviso em": "Apply warning to",
        "@membro": "@member",
        "Motivo: flood no": "Reason: flood in",
        "#geral": "#general",
        // ── Seção Sobre e faixa divisória ──
        "Quem é a ARIA": "Who is ARIA",
        "Uma raposa que fica no seu chat.": "A fox who lives in your chat.",
        "Eu converso como amiga, lembro do fio quando você deixa e ajudo a organizar o servidor sem tirar ninguém do Discord.": "I chat like a friend, remember the thread when you let me, and help organize your server without taking anyone out of Discord.",
        "Conversa com contexto, sempre com seu controle sobre o histórico": "Context-aware chat, always under your control over the history",
        "Monta a estrutura do servidor por tema, com backup antes de aplicar": "Builds the server structure by theme, with a backup before applying",
        "Moderação só com confirmação, para a equipe sempre decidir": "Moderation only with confirmation, so the team always decides",
        "Banner da ARIA: a raposa ao lado da logo e de um chat do Discord": "ARIA banner: the fox next to the logo and a Discord chat",
        "ARIA sentada numa biblioteca, lendo um livro": "ARIA sitting in a library, reading a book",
        // ── Mensagens de checkout, login e status (usadas via siteT) ──
        "Ainda não detectei a ARIA nesse servidor. Confirme o convite e tente de novo.": "I still can’t detect ARIA in that server. Confirm the invite and try again.",
        "Entre com Discord para continuar. Depois seguimos para o pagamento.": "Log in with Discord to continue. Then we’ll move on to payment.",
        "Permita pop-ups para autenticar, ou o login abre nesta aba.": "Allow pop-ups to sign in, or the login will open in this tab.",
        "Checkout cancelado. Nenhuma cobrança foi feita.": "Checkout canceled. No charge was made.",
        "O link de pagamento expirou. Inicie o checkout novamente.": "The payment link has expired. Start checkout again.",
        "Entre com Discord para gerenciar a assinatura.": "Log in with Discord to manage your subscription.",
        "Você ainda não tem uma assinatura ativa para cancelar.": "You don’t have an active subscription to cancel yet.",
        "Assinatura cancelada. A renovação automática foi desligada.": "Subscription canceled. Automatic renewal has been turned off.",
        "Cancelar a renovação automática? Você continua com Premium até o fim do período já pago.": "Cancel automatic renewal? You keep Premium until the end of the period you already paid for.",
        "Login concluído. Abrindo o checkout…": "Login complete. Opening checkout…",
        "Login com Discord concluído.": "Signed in with Discord.",
        "Falha no login com Discord.": "Discord sign-in failed.",
        "Sessão encerrada.": "You’ve been signed out.",
        "Falha ao sair.": "Could not sign out.",
        "Permita pop-ups para concluir o pagamento.": "Allow pop-ups to complete the payment.",
        "Falha ao concluir o login com Discord.": "Could not complete the Discord sign-in.",
        "Login falhou": "Sign-in failed",
        "Pagamento cancelado": "Payment canceled",
        "Checkout expirado": "Checkout expired",
        "Assinatura cancelada": "Subscription canceled",
        "Assinatura": "Subscription",
        "O Asaas precisa abrir o pagamento em uma janela própria por segurança.": "Asaas needs to open the payment in its own window, for security.",
        "Finalize o pagamento na janela aberta.": "Finish the payment in the window that opened.",
        "Esta tela atualiza sozinha quando confirmar.": "This screen updates by itself once it’s confirmed.",
        "A ARIA ainda não está em “{name}”. Abra o Discord, adicione-a e volte aqui para continuar o pagamento.": "ARIA isn’t in “{name}” yet. Open Discord, add her, then come back here to continue the payment.",
        'Desça para conhecer': 'Scroll to discover',
        'Servidores Ativos': 'Active Servers',
        'Comandos Úteis': 'Useful Commands',
        'Status da ARIA': 'ARIA Status',
        'Carregando…': 'Loading…',
        'Atualizando dados…': 'Updating data…',
        'O que eu sei fazer': 'What I can do',
        'Estou aqui para deixar o seu servidor mais animado, organizado e inteligente! ✨':
            'I am here to make your server more lively, organized and smart! ✨',
        'Conversas Inteligentes': 'Smart Conversations',
        'Converso com você de forma natural e me lembro do que já conversamos. Assim, cada conversa fica mais especial e contextual.':
            'I talk with you naturally and remember what we have discussed, making every conversation more personal and contextual.',
        'Utilidades pro Dia a Dia': 'Everyday Utilities',
        'Lembretes, traduções, resumos de canal, embeds e dentre outras funções que ajudam no seu dia a dia no Discord':
            'Reminders, translations, channel summaries, embeds and other tools for your everyday Discord life.',
        'Montagem de Servidor': 'Server Setup',
        'Diga o tema do seu servidor e eu cuido do resto! Crio categorias, canais, cargos e organizo tudo automaticamente.':
            'Tell me your server theme and I will handle the rest. I create categories, channels, roles and organize everything automatically.',
        'Privacidade Garantida': 'Privacy First',
        'Você pode consultar, proteger e apagar seu histórico, além de controlar o contexto que utilizo nas conversas.':
            'Review, protect and delete your history, while controlling the context I use in conversations.',
        'Do Seu Jeito': 'Your Way',
        'Ranking de XP, mini-jogos e até o meu próprio estilo de fala — você escolhe. Bot, todo mundo tem uma. Do seu jeito, só a ARIA.':
            'XP rankings, mini-games and even my speaking style — you choose. Every bot has something; only ARIA is yours.',
        'Feita para o Discord': 'Made for Discord',
        'Reúno IA, ferramentas, voz, moderação e automação diretamente no Discord, sem complicar sua experiência.':
            'I bring AI, tools, voice, moderation and automation directly to Discord without complicating your experience.',
        'Meus Comandos': 'My Commands',
        'Atualizado em 02/12/2026': 'Updated on 12/02/2026',
        'O que significam as etiquetas': 'What the labels mean',
        'Grátis': 'Free',
        'Só no plano do servidor': 'Server plan only',
        'ARIA Free — pode usar sem assinatura': 'ARIA Free — available without a subscription',
        'Sua assinatura pessoal ou servidor com ARIA Server':
            'Your personal subscription or a server with ARIA Server',
        'Permissão: Gerenciar Mensagens': 'Permission: Manage Messages',
        'Permissão: Gerenciar Canais': 'Permission: Manage Channels',
        'Permissão: Gerenciar Servidor': 'Permission: Manage Server',
        'Permissão: Administrador': 'Permission: Administrator',
        'Define o idioma da ARIA no servidor': "Set ARIA's language for the server",
        'Converse com a ARIA': 'Chat with ARIA',
        '<strong>Update:</strong> peça um lembrete informando data, hora e o que será lembrado; confirme em <strong>Criar</strong> e pronto.':
            '<strong>Update:</strong> ask for a reminder with a date, time and what to remember; confirm with <strong>Create</strong> and you are done.',
        'Mini-jogos': 'Mini-games',
        'Cria uma embed': 'Create an embed',
        'Abre um ticket': 'Open a ticket',
        'Resume o canal': 'Summarize the channel',
        'Escolha meu estilo de fala': 'Choose my speaking style',
        'Dá um aviso para um membro': 'Warn a member',
        'Lista os avisos': 'List warnings',
        'Limpa os avisos': 'Clear warnings',
        'Apaga mensagens do canal': 'Delete channel messages',
        'Ativa o modo lento': 'Enable slow mode',
        'Tranca o canal': 'Lock the channel',
        'Destranca o canal': 'Unlock the channel',
        'Entro na call': 'Join the call',
        'Saio da call': 'Leave the call',
        'ARIA Server — pode usar sem assinatura': 'ARIA Server — server subscription required',
        'Sem ferramentas avançadas de servidor': 'No advanced server tools',
        'Comandos gerais, histórico básico e XP': 'General commands, basic history and XP',
        'Comandos de moderação': 'Moderation commands',
        'Utilidades Premium (lembretes, tradução, resumos de canal, embeds, tickets, voz…)':
            'Premium utilities (reminders, translation, channel summaries, embeds, tickets, voice…)',
        'Personalização, mini-jogos e contexto ajustável':
            'Customization, mini-games and adjustable context',
        'Busca web e TTS mais caprichado quando der':
            'Web search and enhanced TTS when available',
        'Vai com você em qualquer servidor — sem precisar de ARIA Server':
            'Follows you to any server — no ARIA Server required',
        'Benefícios <strong>ARIA Premium</strong> pra <strong>todos</strong> os membros':
            ' <strong>ARIA Premium</strong> benefits for <strong>all</strong> members',
        'IA <strong>ilimitada</strong> no servidor': '<strong>Unlimited</strong> AI on the server',
        'Ferramentas de admin e automação do servidor':
            'Server admin and automation tools',
        'Montagem, backup, restauração e reversão do servidor':
            'Server setup, backup, restore and rollback',
        'Boas-vindas, despedidas, boost e tom do servidor':
            'Welcome messages, goodbyes, boosts and server tone',
        'Assinatura mensal via Asaas (cartão), com renovação automática. Se cancelar no site, o acesso segue até o fim do período já pago; depois volta pro ARIA Free sem apagar histórico nem configs. Se o pagamento atrasar (<em>past_due</em>), o Premium pode seguir até o fim do período atual.':
            'Monthly subscription via Asaas (card), with automatic renewal. If cancelled on the website, access continues until the paid period ends; then it returns to ARIA Free without deleting history or settings. If payment is late (<em>past_due</em>), Premium may continue until the current period ends.',
        'Desenvolvida por': 'Developed by',
        'Busque um comando (ex: servidor, ticket, canal)...':
            'Search for a command (e.g. server, ticket, channel)…',
        'Geral': 'General',
        'Tópico': 'Topic',
        'Histórico': 'History',
        'Utilidades': 'Utilities',
        'Diversão': 'Fun',
        'Moderação': 'Moderation',
        'Voz': 'Voice',
        'Economia': 'Economy',
        'Mini-jogos': 'Mini-games',
        'Latência, tempo online e versão': 'Latency, uptime and version',
        'Menu de ajuda e seu plano': 'Help menu and your plan',
        'Info básica do servidor': 'Basic server information',
        'Cria um tópico privado comigo': 'Create a private topic with me',
        'Fecha seu tópico privado': 'Close your private topic',
        'Consulta o histórico (com PIN)': 'View history (with PIN)',
        'Apaga o histórico': 'Delete history',
        'Apaga minhas mensagens na DM': 'Delete my DM messages',
        'Troca o PIN do histórico': 'Change the history PIN',
        'Ajusta o tamanho do contexto': 'Adjust context size',
        'Traduz um texto': 'Translate text',
        'Cria uma embed': 'Create an embed',
        'Abre um ticket': 'Open a ticket',
        'Resume o canal': 'Summarize the channel',
        'Escolha meu estilo de fala': 'Choose my speaking style',
        'Dá um aviso para um membro': 'Warn a member',
        'Lista os avisos': 'List warnings',
        'Limpa os avisos': 'Clear warnings',
        'Apaga mensagens do canal': 'Delete channel messages',
        'Ativa o modo lento': 'Enable slow mode',
        'Tranca o canal': 'Lock the channel',
        'Destranca o canal': 'Unlock the channel',
        'Entro na call': 'Join the call',
        'Saio da call': 'Leave the call',
        'Mostra nível e XP': 'Show level and XP',
        'Top 10 de XP': 'Top 10 XP leaderboard',
        'Define o XP de alguém': "Set someone's XP",
        'Zera o XP de alguém': "Reset someone's XP",
        'Monta o servidor por tema': 'Build the server by theme',
        'Desfaz a última config': 'Undo the last configuration',
        'Backup da configuração': 'Back up the configuration',
        'Restaura um backup': 'Restore a backup',
        'Onboarding (em breve)': 'Onboarding (coming soon)',
        'Configura o sistema de tickets': 'Configure the ticket system',
        'Cargos automáticos': 'Automatic roles',
        'Respondo só com menção/prefixo': 'Respond only when mentioned or prefixed',
        'Painel geral da ARIA': 'ARIA control panel',
        'Lista seus lembretes ativos': 'List your active reminders',
        'Cancela um lembrete': 'Cancel a reminder',
        'Enquete com votação por reações': 'Reaction poll',
        'Mensagem de chegada bonita e personalizada': 'A custom welcome message',
        '/latencia': '/latency',
        '/ajuda': '/help',
        '/servidor info': '/server info',
        '/idioma': '/language',
        '/topico abrir': '/topic open',
        '/topico fechar': '/topic close',
        '/relembrar': '/remember',
        '/esquecer': '/forget',
        '/dm apagar': '/dm delete',
        '/historico pin': '/history pin',
        '/historico limite': '/history limit',
        '/traduzir': '/translate',
        '/cartao': '/card',
        '/ticket abrir': '/ticket open',
        '/canal resumir': '/channel summarize',
        '/lembrete listar': '/reminder list',
        '/lembrete cancelar': '/reminder cancel',
        '/personalizar': '/customize',
        '/diversao': '/fun',
        '/aviso aplicar': '/warning apply',
        '/aviso listar': '/warning list',
        '/aviso limpar': '/warning clear',
        '/canal apagar': '/channel delete',
        '/canal lento': '/channel slowmode',
        '/canal trancar': '/channel lock',
        '/canal destrancar': '/channel unlock',
        '/enquete': '/poll',
        '/voz entrar': '/voice join',
        '/voz sair': '/voice leave',
        '/nivel': '/level',
        '/placar': '/leaderboard',
        '/xp definir': '/xp set',
        '/xp resetar': '/xp reset',
        '/servidor montar': '/server setup',
        '/servidor reverter': '/server revert',
        '/servidor backup': '/server backup',
        '/servidor restaurar': '/server restore',
        '/onboarding': '/onboarding',
        '/ticket configurar': '/ticket configure',
        '/aria cargo': '/aria role',
        '/aria foco': '/aria focus',
        '/aria configurar': '/aria configure',
        '/boasvindas configurar': '/welcome configure',
        'Ops, não achei nenhum comando com isso!': 'Oops, no command matched that!',
        'Planos de Assinatura': 'Subscription Plans',
        'Bem simples: pode testar de graça, liberar mais pra você, ou liberar tudo pro servidor inteiro.':
            'Simple: try it for free, unlock more for yourself, or unlock everything for the whole server.',
        'Pra me conhecer, conversar um pouco e usar o básico sem pagar nada.':
            'Get to know me, chat a little and use the basics for free.',
        'Pra você se…': 'For you if…',
        'Assinatura individual: os benefícios vão com você em qualquer servidor onde eu estiver.':
            'Individual subscription: your benefits follow you to every server where I am.',
        'Assinatura da comunidade: libero o Premium pra todo mundo neste servidor.':
            'Community subscription: unlock Premium for everyone in this server.',
        'Assine se…': 'Subscribe if…',
        'Assinatura mensal via Asaas (cartão), com renovação automática.':
            'Monthly subscription via Asaas (card), with automatic renewal.',
        'Diferença do Free: IA ilimitada, memória maior, utilidades Premium e moderação. Sozinho ainda não libera as ferramentas de admin do servidor.':
            'Difference from Free: unlimited AI, more memory, Premium utilities and moderation. It does not unlock server admin tools by itself.',
        'Diferença do ARIA Premium: cobre o servidor inteiro + ferramentas de admin. Se é só pra você, o ARIA Premium já resolve.':
            'Difference from ARIA Premium: covers the whole server plus admin tools. If it is just for you, ARIA Premium is enough.',
        '6 mensagens de IA por servidor — ao estourar, 72h sem IA':
            '6 AI messages per server — after that, AI is unavailable for 72 hours',
        'Histórico de até 12 mensagens': 'History of up to 12 messages',
        'Mensagens de IA ilimitadas': 'Unlimited AI messages',
        'Contexto de até 100 mensagens': 'Context of up to 100 messages',
        'Assine se… você fala bastante comigo e quer utilidades e jogos sem o limite do Free.':
            'Subscribe if you chat with me often and want utilities and games without the Free limit.',
        'Assinatura individual: os benefícios vão com você em qualquer servidor onde eu estiver.':
            'Individual subscription: your benefits follow you to every server where I am.',
        'Assinar Premium': 'Subscribe to Premium',
        'Cancelar assinatura': 'Cancel subscription',
        'Assinar para servidor': 'Subscribe for server',
        'Privacidade': 'Privacy',
        'Termos': 'Terms',
        'Agradecimentos': 'Acknowledgments',
        'Voltar ao topo ↑': 'Back to top ↑',
        'Servidor oficial': 'Official server',
        'CHECKOUT PROTEGIDO': 'SECURE CHECKOUT',
        'Finalizar pagamento': 'Complete payment',
        'Assinatura segura via Asaas': 'Secure subscription via Asaas',
        'Abrindo checkout…': 'Opening checkout…',
        'QUASE LÁ': 'ALMOST THERE',
        'Pagamento seguro via Asaas': 'Secure payment via Asaas',
        'O pagamento será aberto em uma janela própria, protegida pelo Asaas.':
            'Payment will open in a separate window protected by Asaas.',
        'Abrir pagamento seguro': 'Open secure payment',
        'Conexão segura': 'Secure connection',
        'Dados protegidos pelo Asaas': 'Data protected by Asaas',
        'Pagamento confirmado': 'Payment confirmed',
        'Continuar': 'Continue',
        'Entre no nosso servidor': 'Join our server',
        'Acesso Premium até': 'Premium access until',
        'Indisponível': 'Unavailable',
        'Online': 'Online',
        'Offline': 'Offline',
        'Atualizado às': 'Updated at',
        'Sua sessão expirou. Entre com Discord e tente de novo.':
            'Your session expired. Sign in with Discord and try again.',
        'Tudo certo': 'All set',
        'Algo deu errado': 'Something went wrong',
        'Atenção': 'Attention',
        'O pagamento está temporariamente indisponível. Estamos liberando os métodos de cobrança — tente de novo em instantes.':
            'Payment is temporarily unavailable. We are enabling payment methods — try again shortly.',
        'Houve um problema ao vincular seu cadastro de pagamento. Atualize a página e tente novamente — se persistir, fale com o suporte.':
            'There was a problem linking your payment profile. Refresh and try again — if it persists, contact support.',
        'O checkout está temporariamente fora do ar. Já estamos ajustando — tente novamente em breve.':
            'Checkout is temporarily unavailable. We are fixing it — try again soon.',
        'Muitas tentativas seguidas. Espere alguns segundos e tente de novo.':
            'Too many attempts. Wait a few seconds and try again.',
        'Algo deu errado ao processar o pagamento. Tente novamente.':
            'Something went wrong while processing payment. Try again.',
        'Não foi possível atualizar os dados agora.': 'Unable to update the data right now.',
        'Não foi possível seguir com esse servidor. Confira se você é admin e se a ARIA já está nele.':
            'Unable to continue with this server. Check that you are an admin and ARIA is already there.',
        'Essa assinatura já está ativa. Use “Cancelar assinatura” se quiser encerrar a renovação.':
            'This subscription is already active. Use “Cancel subscription” to stop renewal.',
        'Este plano ainda não está disponível para compra. Tente mais tarde ou fale com o suporte no servidor oficial.':
            'This plan is not available for purchase yet. Try later or contact support in the official server.',
        'Não conseguimos concluir o pagamento com esse cartão. Confira os dados ou use outro método.':
            'We could not complete payment with this card. Check the details or use another method.',
        'Não deu para abrir o pagamento agora. Tente novamente em alguns instantes.':
            'We could not open payment right now. Try again in a moment.',
        'Não foi possível conectar. Verifique sua internet e tente de novo.':
            'Could not connect. Check your internet connection and try again.',
        'Não encontramos uma assinatura ativa para cancelar.':
            'We could not find an active subscription to cancel.',
        'Não foi possível concluir o pagamento agora. Tente novamente em instantes.':
            'Unable to complete payment right now. Try again shortly.',
        'Não foi possível concluir. Tente novamente em instantes.':
            'Unable to complete this. Try again shortly.',
        'Pagamento recebido. Estamos liberando seu Premium — esta tela atualiza sozinha.':
            'Payment received. We are enabling Premium — this page updates automatically.',
        'Você já tem ARIA Premium ativo.': 'You already have active ARIA Premium.',
        'Nenhum servidor com permissão de administrador encontrado.':
            'No server with administrator permission was found.',
        'Falha ao verificar o servidor.': 'Failed to verify the server.',
        'Falha ao listar servidores.': 'Failed to list servers.',
        'Não foi possível iniciar o checkout.': 'Unable to start checkout.',
        'Não foi possível iniciar o checkout do servidor.': 'Unable to start server checkout.',
        'Login concluído. Escolha o servidor para assinar.':
            'Sign-in complete. Choose the server to subscribe.',
        'Assinatura gerenciada. Se você cancelou, o Premium segue até o fim do período pago.':
            'Subscription managed. If you cancelled, Premium continues until the paid period ends.',
        'Aviso': 'Notice',
        'OK': 'OK'
    };

    const originalText = new WeakMap();
    const originalMeta = new WeakMap();
    const originalAttributes = new WeakMap();
    let originalTitle = null;
    let current = null;
    const fragmentTranslations = [
        ['Permissão: Gerenciar Mensagens', 'Permission: Manage Messages'],
        ['Permissão: Gerenciar Canais', 'Permission: Manage Channels'],
        ['Permissão: Gerenciar Servidor', 'Permission: Manage Server'],
        ['Permissão: Administrador', 'Permission: Administrator'],
        ['ARIA Free — pode usar sem assinatura', 'ARIA Free — available without a subscription'],
        ['Sua assinatura pessoal ou servidor com ARIA Server', 'Your personal subscription or a server with ARIA Server'],
        ['Benefícios ', 'Benefits '],
        [' pra ', ' for '],
        [' todos ', ' all '],
        [' membros', ' members'],
        ['ilimitada', 'unlimited'],
        ['no servidor', 'on the server'],
        ['Ferramentas de admin', 'Admin tools'],
        ['automação do servidor', 'server automation'],
        ['Boas-vindas', 'Welcome messages'],
        ['despedidas', 'goodbyes'],
        ['Permissão', 'Permission'],
        ['Atualizado em ', 'Updated on '],
        ['Atualizado às ', 'Updated at '],
        ['Update:', 'Update:'],
        ['peça um lembrete informando data, hora e o que será lembrado; confirme em ', 'ask for a reminder with a date, time and what to remember; confirm with '],
        [' e pronto.', ' and you are done.'],
        ['Assinatura mensal via Asaas (cartão), com renovação automática. Se cancelar no site, o acesso segue até o fim do período já pago; depois volta pro ARIA Free sem apagar histórico nem configs. Se o pagamento atrasar (', 'Monthly subscription via Asaas (card), with automatic renewal. If cancelled on the website, access continues until the paid period ends; then it returns to ARIA Free without deleting history or settings. If payment is late ('],
        ['), o Premium pode seguir até o fim do período atual.', '), Premium may continue until the current period ends.'],
        ['Desenvolvida por', 'Developed by'],
        ['Servidor oficial no Discord', 'Official server on Discord'],
        ['Servidor oficial', 'Official server'],
        ['Documentos oficiais', 'Official documents'],
        ['Informações', 'Information'],
        ['Links', 'Links'],
        ['privacidade', 'privacy'],
        ['termos', 'terms'],
        ['voltar-ao-site', 'back-to-site'],
        ['agradecimentos', 'acknowledgments'],
        ['online', 'online'],
        ['Política de Privacidade', 'Privacy Policy'],
        ['Como eu cuido dos seus dados', 'How I handle your data'],
        ['Versão: ', 'Version: '],
        ['clara, direta e sem juridiquês desnecessário.', 'clear, direct and without unnecessary legalese.'],
        ['Escopo', 'Scope'],
        ['O que eu posso guardar', 'What I may store'],
        ['Pra que eu uso', 'What I use it for'],
        ['Serviços externos', 'External services'],
        ['Base legal', 'Legal basis'],
        ['Retenção e exclusão', 'Retention and deletion'],
        ['Segurança', 'Security'],
        ['Seus direitos', 'Your rights'],
        ['Um pedido de amiga', 'A small request'],
        ['Alterações', 'Changes'],
        ['Contato', 'Contact'],
        ['Termos de Serviço', 'Terms of Service'],
        ['As regrinhas do nosso uso', 'The rules for using ARIA'],
        ['Aceitação', 'Acceptance'],
        ['O que eu ofereço', 'What I offer'],
        ['Uso permitido', 'Permitted use'],
        ['Planos, pagamentos e cancelamento', 'Plans, payments and cancellation'],
        ['Comandos, planos e permissões Discord', 'Commands, plans and Discord permissions'],
        ['Disponibilidade e precisão', 'Availability and accuracy'],
        ['Seu conteúdo', 'Your content'],
        ['Limitação de responsabilidade', 'Limitation of liability'],
        ['Suspensão', 'Suspension'],
        ['Lei aplicável', 'Applicable law'],
        ['Esta política explica como eu, a ', 'This policy explains how I, '],
        ['trato seus dados quando você usa meus comandos, me menciona, conversa comigo, usa voz, envia anexos, abre tickets ou assina Aria Premium / Aria Server no Discord e no site.',
            'handle your data when you use my commands, mention me, chat with me, use voice, send attachments, open tickets or subscribe to Aria Premium / Aria Server on Discord and the website.'],
        ['Eu vivo no Discord, então o uso também depende das regras e da infraestrutura do Discord e de serviços externos (IA, voz, mídia, busca e pagamentos com Asaas).',
            'I live on Discord, so use also depends on Discord rules and infrastructure and on external services (AI, voice, media, search and Asaas payments).'],
        ['Eu não vendo seus dados. Pra funcionar, posso enviar o necessário a serviços de IA, voz, busca, mídia, hospedagem, banco de dados, Discord e Asaas — só pra cumprir o pedido, garantir segurança ou atender obrigações legais.',
            'I do not sell your data. To operate, I may send what is necessary to AI, voice, search, media, hosting, database, Discord and Asaas services — only to fulfill your request, keep things safe or meet legal obligations.'],
        ['Você pode pedir acesso, correção, informação, exclusão ou bloqueio, conforme a legislação (incluindo a LGPD). Às vezes eu preciso confirmar sua identidade.',
            'You may request access, correction, information, deletion or restriction as allowed by law (including the LGPD). I may sometimes need to verify your identity.'],
        ['Ao me usar (no Discord e neste site), você concorda com estes Termos e com a Política de Privacidade. Se não concordar, é só parar de me usar — sem drama.',
            'By using me (on Discord and this website), you agree to these Terms and the Privacy Policy. If you disagree, simply stop using me.'],
        ['Posso ficar offline por manutenção ou falhas de terceiros. Às vezes eu troco as patinhas — revise respostas importantes antes de decidir.',
            'I may go offline for maintenance or third-party failures. I can sometimes get things wrong — review important answers before making decisions.'],
        ['O que você envia continua seu. Ao interagir, você autoriza o processamento técnico pra eu cumprir o pedido.',
            'What you send remains yours. By interacting, you authorize the technical processing needed to fulfill your request.'],
        ['Regidos pela legislação brasileira aplicável.', 'These terms are governed by applicable Brazilian law.'],
        ['Última atualização: ', 'Last updated: '],
        ['Dúvidas? Fala com o programador:', 'Questions? Contact the developer:'],
    ];

    function normalize(value) {
        return String(value || '').toLowerCase().startsWith('en') ? 'en' : 'pt';
    }

    function resolve() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) return normalize(stored);
        } catch (_) {}
        const query = new URLSearchParams(window.location.search).get('lang');
        if (query) return normalize(query);
        // site2 é escrito em português; o inglês fica só como opção manual pelo seletor.
        return 'pt';
    }

    function translateText(text, locale) {
        const value = text.trim();
        if (!value || locale === 'pt') return text;
        const translated = translations[value];
        if (translated) return text.replace(value, translated);
        return fragmentTranslations.reduce(
            (result, [source, target]) => result.replaceAll(source, target),
            text,
        );
    }

    function apply(locale) {
        current = normalize(locale);
        document.documentElement.lang = locales[current];
        if (originalTitle === null) originalTitle = document.title;
        document.title = current === 'en' ? translateText(originalTitle, current) : originalTitle;
        document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]').forEach((meta) => {
            if (!originalMeta.has(meta)) originalMeta.set(meta, meta.getAttribute('content') || '');
            const value = originalMeta.get(meta);
            meta.setAttribute('content', current === 'en' ? translateText(value, current) : value);
        });
        const ogLocale = document.querySelector('meta[property="og:locale"]');
        if (ogLocale) ogLocale.setAttribute('content', current === 'en' ? 'en_US' : 'pt_BR');
        document.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach((element) => {
            if (!originalAttributes.has(element)) originalAttributes.set(element, {});
            const saved = originalAttributes.get(element);
            ['title', 'aria-label', 'placeholder', 'alt'].forEach((attribute) => {
                const value = element.getAttribute(attribute);
                if (!value) return;
                if (!saved[attribute]) saved[attribute] = value;
                const original = saved[attribute];
                element.setAttribute(attribute, translateText(original, current));
            });
        });
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach((node) => {
            if (node.parentElement && ['SCRIPT', 'STYLE'].includes(node.parentElement.tagName)) return;
            if (!originalText.has(node)) originalText.set(node, node.nodeValue);
            const original = originalText.get(node);
            node.nodeValue = current === 'pt' ? original : translateText(original, current);
        });
        document.querySelectorAll('.aria-lang-option').forEach((button) => {
            const active = button.dataset.locale === current;
            button.setAttribute('aria-pressed', String(active));
            button.toggleAttribute('data-active', active);
            if (button.dataset.locale === 'pt') {
                button.setAttribute('aria-label', current === 'en' ? 'Portuguese (Brazil)' : 'Português (Brasil)');
                button.setAttribute('title', current === 'en' ? 'Portuguese (Brazil)' : 'Português (Brasil)');
            } else {
                button.setAttribute('aria-label', current === 'en' ? 'English (United States)' : 'Inglês (Estados Unidos)');
                button.setAttribute('title', current === 'en' ? 'English (United States)' : 'Inglês (Estados Unidos)');
            }
        });
        const switcher = document.getElementById('ariaLangSwitch');
        if (switcher) {
            switcher.setAttribute('aria-label', current === 'en' ? 'Language' : 'Idioma');
        }
        window.dispatchEvent(new CustomEvent('aria:localechange', {
            detail: { locale: locales[current] }
        }));
    }

    function createSwitcher() {
        const host = document.querySelector('.nav-end') || document.querySelector('.nav-start') || document.querySelector('.dc-topbar');
        if (!host || document.getElementById('ariaLangSwitch')) return;
        const wrapper = document.createElement('div');
        wrapper.id = 'ariaLangSwitch';
        wrapper.className = 'aria-lang-switch';
        wrapper.setAttribute('role', 'group');
        wrapper.setAttribute('aria-label', 'Language');
        wrapper.innerHTML = `
            <button type="button" class="aria-lang-option" data-locale="pt"
                    aria-label="Português (Brasil)" title="Português (Brasil)" aria-pressed="false">
                <span aria-hidden="true">🇧🇷</span><span class="sr-only">Português</span>
            </button>
            <button type="button" class="aria-lang-option" data-locale="en"
                    aria-label="English (United States)" title="English (United States)" aria-pressed="false">
                <span aria-hidden="true">🇺🇸</span><span class="sr-only">English</span>
            </button>`;
        // Idioma à direita, logo antes do botão de login
        if (host.classList.contains('nav-start')) host.appendChild(wrapper);
        else {
            const authSlot = host.querySelector('.nav-auth');
            host.insertBefore(wrapper, authSlot || host.firstElementChild);
        }
        wrapper.addEventListener('click', (event) => {
            const button = event.target.closest('.aria-lang-option');
            if (!button) return;
            const locale = normalize(button.dataset.locale);
            try { localStorage.setItem(STORAGE_KEY, locales[locale]); } catch (_) {}
            apply(locale);
        });
    }

    window.ariaI18n = {
        get locale() { return locales[current || resolve()]; },
        t(value) { return current === 'en' ? (translations[value] || value) : value; },
        apply
    };

    function init() {
        createSwitcher();
        apply(resolve());
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
