## [3.72.1] - 2026-12-11
- Calendário: ao **salvar** mudanças numa agenda recorrente, pergunta **só esta ocorrência** (cria um evento avulso no dia e grava a data em `exdates` da série), **esta e as seguintes** (a série termina no dia anterior e uma nova começa no dia, com `exdates` posteriores) ou **todas** (altera a série e mantém o início dela). O formulário mostra o dia da ocorrência aberta; o dia mexido ali desloca a série no caso "todas". Sem alteração, salvar não pergunta; na primeira ocorrência não há "esta e as seguintes". Testes em `calendar-excluir-ocorrencia.spec.js`.

## [3.72.0] - 2026-12-11
- Calendário: excluir uma agenda recorrente pergunta **só esta ocorrência**, **esta e as seguintes** ou **todas**. "Só esta" grava a data em `exdates` (a série continua); "esta e as seguintes" encerra a série no dia anterior (`recurrenceEndDate`); na primeira ocorrência só há "só esta" e "todas". As visões do calendário passam o dia clicado ao abrir a agenda (`openEventComposer(ev, dia)`). Agenda que não repete mantém a confirmação simples. Limitação: no Outlook a exclusão de uma única ocorrência ainda não é replicada (o encerramento da série é). Novo `tests/specs/calendar-excluir-ocorrencia.spec.js`.

## [3.71.1] - 2026-12-10
- PWA: o voltar do aparelho não sai mais do app. Uma entrada-guarda no fundo do histórico absorve o voltar no primeiro nível; com tarefa ou nota aberta (celular), o voltar fecha o item e fechar pela tela desfaz a entrada. Só liga no app instalado (display-mode standalone / iOS) ou com `localStorage.dounoGuardVoltar = '1'` (testes); no navegador comum o histórico segue como antes. Novo `tests/specs/voltar-pwa.spec.js`.

## [3.71.0] - 2026-12-10
- Foco (celular): abas **Hoje | Favoritos**. Favoritos mostra em cartões as tarefas, notas e listas com estrela (lista com barra de progresso, nota com prévia). Sem a barra de menus no Foco: embaixo, o seletor **Foco | Modo completo**. No Modo completo some o botão "Sair do foco" do topo e o Foco passa a ser uma bolinha flutuante acima da barra (some com tarefa/nota aberta). Abrir tarefa ou nota pelo Foco e fechar (botão "‹ Foco") volta ao Foco, na mesma aba.

## [3.70.3] - 2026-12-10
- Notas/Lista: arrastar um item entre seções (um só conjunto de linhas; o arrastar compartilhado nota também a mudança de grupo). Busca do topo mostra "Lista · n de m concluídos" nas notas-lista.
- Testes: tarefas "feitas/criadas hoje" do Resumo não dependem mais da hora do dia; teste do botão "+" acompanha o rótulo "Nova" das Notas; pipeline instala as dependências da raiz (esbuild).

## [3.70.2] - 2026-12-10
- Notas: a lista lateral mostra o ícone de nota (file-text) na frente das notas de texto, como já havia o de lista. No tema escuro os ícones de nota/lista e os destaques da lista (+ Adicionar item, Nova seção) usam o azul claro (--primary-dark) em vez do azul da marca, escuro demais.

## [3.70.1] - 2026-12-09
- Notas: o botão de criar vira um só, "Nova ▾" (com a setinha dentro), e abre as opções Nova nota e Nova lista; some a seta separada ao lado de "Nova nota".

## [3.70.0] - 2026-12-09
- Notas: novo formato **Lista**. O botão "Nova ▾" das Notas (opções Nova nota e Nova lista; "Lista" também no menu Novo) cria uma nota de itens marcáveis: Enter cria o próximo item, quantidade opcional, seções com contador, reordenar pela alça (mouse e toque), barra de progresso, "Desmarcar tudo" e "Ocultar concluídos". Concluídos ficam no lugar, riscados.
- Notas: na lista lateral a nota-lista mostra ícone, andamento (n de m) e os itens que faltam na prévia. Alternar Texto | Lista converte a nota (ao voltar para Texto sem mexer nos itens, o texto original com formatação é restaurado). Duplicar copia os itens; exportar em Markdown gera "- [ ] / - [x]".
- Dados: nota ganha `kind` ('text' | 'list'), `items` [{id,text,qty,done,sectionId}], `sections` [{id,name}], `hideDone` e `textBackup`; o campo `body` continua preenchido com o texto dos itens (busca, prévia e PDF funcionam). Notas antigas viram kind 'text' na normalização. Sem vínculo de itens com tarefas nesta versão.

## [3.69.1] - 2026-12-08
- Tarefas: a descrição mostra 5 linhas (altura em em, acompanha o tamanho da letra) em vez de 160px; o excedente rola dentro do campo.

## [3.69.0] - 2026-12-08
- Tarefas: o @ (descrição e comentários) lista também projetos; escolher grava @[proj:ID Nome] (chip que abre o projeto) e relaciona o projeto à tarefa em task.relatedProjectIds, sem alterar projectId/stageId. Nova seção "Projetos relacionados" na aba Relacionados, com seletor "Relacionar".

## [3.68.1] - 2026-12-07
- Tarefas: a descrição tem altura fixa (160px, ajustável pela alça) no modo de edição e de leitura; texto maior rola dentro do campo em vez de esticar o painel.

## [3.68.0] - 2026-11-30
- Tarefas: calendário de Prazo e Retomar em abre ancorado no campo (abaixo; sem espaço, acima), sem escurecer o fundo. Clique no dia salva e fecha (saem Cancelar e OK; "Remover prazo" continua). Esc fecha só o calendário.

## [3.67.0] - 2026-11-30
- Resumo diário: e-mail por espaço (category.digestEmail), até 5 endereços extras, botão de teste e opção de manter o resumo geral (digestGeral). Exige publicar a função daily-digest no Supabase.

## [3.66.3] - 2026-11-30
- Sincronização: a conferência periódica (45 s e foco) busca só updated_at e não troca o estado nem redesenha a tela se a nuvem não mudou.

## [3.66.2] - 2026-11-27
- Visual: abas do painel da tarefa com ícones (Phosphor note-pencil e link); aba ativa com título em --ink e sublinhado azul.

## [3.66.1] - 2026-11-27
- Tarefas: remover o prazo (botão do calendário ou apagando o campo) limpa a data e a hora.

## [3.66.0] - 2026-11-25
- Tarefas: endereços (http://, https://, www.) na descrição e nos comentários viram link clicável que abre em nova aba (noopener). Na descrição, o texto fica em modo leitura quando tem link ou citação; clicar fora do link volta a editar.

## [3.65.0] - 2026-11-23
- Backup: cópia automática diária do estado na tabela state_backups (últimas 7 + 'pre-restauracao'), com lista e restauração em Configurações > Backup. Exige rodar o SQL de supabase/schema.sql (seção v3.65); sem a tabela o sistema segue normal.
- Visual: tarefa vencida usa vermelho puro, sem o tom rosado: selo/bandeira #BE1E1E (claro) e #C42024 (escuro), mais fechados, e título/data/ícone #DC2626 (claro) e #E5383B (escuro, um pouco mais claro para destacar do fundo). As barras de prioridade seguem as cores do Resumo.
- Visual: as barras de prioridade da lista usam exatamente as cores do Resumo do dia (tema escuro: #2E90FA, #12B76A, #F79009, #E11D48); título, data e ícone de vencida usam um vermelho mais fechado (--overdue-ink #C8143E no escuro).
- Visual: o vermelho de tarefa vencida/crítica (título, data, barra lateral, selos e retomada vencida) passa a ser o mesmo #E11D48 do Resumo do dia, também no tema escuro (antes #C86580/#A8364A, mais opaco).
- Biblioteca: limpeza de textos órfãos passa de 7 para 10 dias (maior que a retenção das cópias).

## [3.64.4] - 2026-11-23
- Biblioteca: limpeza automática (1x por sessão, após salvar) dos textos em library_contents cujo item já não existe e que estão parados há mais de 7 dias.
- Dados: avatar (123 → 10 KB) e um anexo (156 → 105 KB) já guardados foram reduzidos direto na nuvem, com backup prévio.

## [3.64.3] - 2026-11-23
- Acessibilidade: contraste do texto secundário (--ink-faint #646D7A no claro e #8C93A0 no escuro; #94A3B8 fixo passou a usar o token), título de nível 1 do Calendário (só leitores de tela) e título da Ajuda como h2. Axe: 199 → cerca de 36 nós com contraste baixo.

## [3.64.2] - 2026-11-23
- Acessibilidade (auditoria axe-core): aria-label nos botões só de ícone (fechar ajuda, ⋮ da tarefa, excluir subtarefa) e nos campos de prazo; título da tela com role heading nível 1; linhas da Biblioteca com role group em vez de button (continham botões). Sem mudança visual.

## [3.64.1] - 2026-11-23
- Segurança: normalizeState() passa a sanitizar o estado (cores, horas, imagens e o HTML rico das notas, por lista de permitidos). Um backup JSON adulterado não executa mais código na origem do app. Texto válido não é reescrito.

## [3.64.0] - 2026-11-23
- Biblioteca: o texto de páginas HTML e skills (a partir de 20 mil caracteres) passa a ficar na tabela library_contents, só do dono (RLS), e é carregado ao abrir o item. O registro principal leva só os metadados (ref, contagem da skill, tamanho da página). O texto sobe antes de sair do registro; se o envio falhar, continua dentro do item. Sem nuvem nada muda. Backup em arquivo inclui os textos. Formato dos dados passa a 2 (versões anteriores a 3.63.1 não têm a trava de gravação).

## [3.63.1] - 2026-11-23
- Dados: o estado passa a guardar a versão do formato (schemaVersion; sem número = formato 1) e há uma estrutura de migrações versionadas. Uma cópia do sistema não grava dados de formato mais novo que o seu: recusa, avisa e oferece atualizar a página. Prepara mudanças futuras de formato sem risco de uma aba antiga desfazê-las.

## [3.63.0] - 2026-11-23
- Imagens: capturas coladas, anexos de tarefa e de comentário (PNG/JPEG) são reduzidos a no máximo 1600 px e gravados em JPEG (PNG com transparência continua PNG); o avatar passa a ser gravado em JPEG. GIF, SVG e imagens já leves não são alterados. Menos peso no registro enviado à nuvem a cada salvamento.

## [3.62.6] - 2026-11-21
- Sincronização: o salvamento confere só a versão da nuvem (updated_at) e baixa o estado completo apenas quando houve alteração em outro aparelho. Reduz cerca de metade do tráfego por salvamento.

## [3.62.5] - 2026-11-20
- Segurança: cabeçalhos HTTP (nosniff, Referrer-Policy, frame-ancestors, Permissions-Policy) e scripts externos com versão fixa e verificação de integridade (SRI): supabase-js 2.119.2, jsPDF e autoTable.

## [3.62.4] - 2026-11-18
- Tarefas (desktop): so a lista rola, dentro do proprio quadro; cabecalho, painel e Resumo do dia ficam parados e nao sobra mais vazio embaixo da lista.

## [3.62.3] - 2026-11-18
- Corrigida a rolagem: com o mouse sobre o painel da tarefa ou o Resumo do dia, a lista de tras nao rola mais junto.

## [3.62.2] - 2026-11-18
- Tarefa: mais espaço entre as abas e os campos Retomar em/Prazo; textos de lista vazia em Relacionados simplificados.

## [3.62.1] - 2026-11-18
- Biblioteca: a busca do topo procura só pelo título (não mais por endereço, descrição ou texto da skill). A busca no texto continua dentro da skill.

## [3.62.0] - 2026-11-18
- Tarefa: abas Detalhamento e Relacionados. Relacionados lista tarefas vinculadas (nos dois lados), notas e documentos (inclui itens da Biblioteca) e agenda, com × para tirar o vínculo.
- @ vira link simples no texto (sem borda); tarefas citadas entram em Relacionados ao salvar.

## [3.61.0] - 2026-11-18
- Tarefa: citar outra tarefa com @ na descrição e nos comentários (busca por nome ou número; vira chip clicável que abre a tarefa).

## [3.60.1] - 2026-11-17
- Calendário de prazo e retomar: dias do mês anterior e do próximo aparecem mais claros; clicar escolhe a data e abre aquele mês.

## [3.60.0] - 2026-11-16 20:30
- Resumo: rosca do Status das tarefas maior (128 px) e legenda mais à direita. Ritmo: legenda do gráfico no rodapé, à direita, com amostras de linha; sem prazo e sem retomada ao lado dos atalhos do dia.

## [3.59.4] - 2026-11-16 19:30
- Resumo: no cartão de ritmo, número de concluídas maior (38 px), indicadores um pouco mais baixos e gráfico mais alto.

## [3.59.3] - 2026-11-16 18:30
- Resumo: cartão de ritmo bem mais baixo. Saldo da fila, ritmo médio e hoje ficam ao lado do número grande; a legenda vai para o título; atrasadas, vencem hoje, retomar, sem prazo e sem retomada ficam numa linha no rodapé.

## [3.59.2] - 2026-11-16 17:30
- Resumo: cartão de ritmo no padrão compacto dos outros cartões (mesmo título com ícone, mesmo espaçamento, número e filtro menores).

## [3.59.1] - 2026-11-16 17:00
- Resumo (desktop): o gráfico de ritmo volta a ocupar só o lugar do antigo cartão Hoje, na mesma linha de Status das tarefas e Compromissos, com gráfico e indicadores menores.

## [3.59.0] - 2026-11-16 16:00
- Resumo (desktop): o cartão Hoje dá lugar a um gráfico de linha no topo (concluídas × criadas × período anterior) com filtro Semana, Mês e Trimestre, ligado ao filtro de período da barra. Ao lado: saldo da fila, ritmo médio e andamento de hoje, com atalhos para atrasadas, vencem hoje, retomar, sem prazo e sem retomada. Funciona nos temas claro e escuro.

## [3.58.3] - 2026-11-16 15:00
- Resumo: a barra por cores do cartão Hoje não corta mais o texto dos trechos pequenos quando os grupos são muito desiguais.

## [3.58.2] - 2026-11-16 14:00
- Página HTML em aba própria (/app/pagina/<id>): o aviso "Nova versão disponível" não aparece mais por cima da página nem recarrega a aba. No app normal o aviso segue igual.

## [3.58.1] - 2026-11-16 12:00
- Pesquisa: a lista de resultados tem largura fixa. Títulos longos são recortados em volta do trecho encontrado (destacado) e o restante vira "…", com o nome inteiro no tooltip. Antes a lista esticava e saía da tela.

## [3.58.0] - 2026-11-16 10:00
- Resumo (desktop): novo cartão Hoje com o total de itens que pedem atenção, barra de composição (atrasadas, vencem hoje, para retomar, clicável), prioridades abertas e mini-KPIs (feitas hoje, em andamento, sem prazo, sem retomada). Sai o gráfico dos 14 dias.

## [3.57.2] - 2026-11-15 10:00
- Foco (celular): sem avatar no topo; a barra de baixo é a mesma das outras telas (sem o item Foco, que liga só pelo botão flutuante). O botão Desligar passou a Sair do foco, avermelhado.

## [3.57.1] - 2026-11-14 16:00
- Celular: botão Foco flutuante acima da barra de baixo (sai do topo). No Foco, a barra de baixo flutua sobre o conteúdo com seis abas (Foco marcado); tocar em outra aba sai do Foco. Desligar segue no topo.

## [3.57.0] - 2026-11-14 15:00
- Foco (celular): o progresso do dia fica em destaque acima da primeira tarefa. O botão do topo vira Desligar; à direita ficam lupa, sino e Desligar; o perfil (com o menu) foi para a esquerda, ao lado do logo.

## [3.56.5] - 2026-11-14 14:00
- Tarefa (celular): o Prazo deixa de abrir o seletor nativo do aparelho (com Configurar); o toque na data abre só o calendário do app. O horário segue no campo dele.

## [3.56.4] - 2026-11-14 13:00
- Tarefa: o Prazo usa o calendário do app (Cancelar / OK) no lugar do calendário nativo, com Remover prazo no rodapé e os limites da etapa. Retomar em continua com o mesmo calendário.

## [3.56.3] - 2026-11-14 12:00
- Tarefa: Retomar em > Personalizada abre um calendário do app (Cancelar / OK) no lugar do calendário nativo. O menu ganha 30 dias. Remover retomada segue no menu do campo.
- Celular: a data do Prazo deixa de ser cortada.

## [3.56.2] - 2026-11-14 11:00
- Tarefa (celular): o campo Retomar em não quebra mais a linha em "em 2 dias".

## [3.56.1] - 2026-11-14 10:00
- Foco: a fila agora inclui as tarefas com a data de retomar até hoje (retomada de hoje e retomadas vencidas), além das atrasadas e com prazo hoje. Rótulos: Retomar hoje / Retomada vencida. Retomadas no futuro não entram. A contagem de progresso do dia continua só com prazo hoje.

## [3.56.0] - 2026-11-14 09:00
- Celular: o app sempre abre no Foco (tela principal). O botão Foco desliga só até fechar o app; deixa de guardar a escolha no aparelho. No computador nada muda. Testes: gotoApp desliga o Foco por padrão (foco: true para abrir nele).

## [3.55.1] - 2026-11-13 22:30
- Correção (painel da tarefa): clicar na prioridade já marcada desmarcava e deixava a tarefa sem prioridade. Agora a prioridade é obrigatória: o clique repetido mantém a seleção. Tarefas já salvas sem prioridade viram Média ao carregar.

## [3.55.0] - 2026-11-13 22:00
- Projetos: painel à direita com abas Resumo | Documentação (celular: aba Docs). Associar itens da Biblioteca e anotações ao projeto (p.docs), com seletor com busca e várias marcações; filtros Tudo/Biblioteca/Notas; abrir o item leva ao detalhe; desassociar pelo ✕; item apagado some da lista. "Vindo das tarefas" (só leitura): notas ligadas às tarefas do projeto e anexos das tarefas, com a tarefa de origem. Novo módulo 61-documentacao-projeto.js.

## [3.54.1] - 2026-11-13 21:00
- Projetos, linha do tempo: o check verde (15 px) e a linha esverdeada da etapa concluída voltaram (removidos por engano na 3.54.0). Mantido: "100%" do lado de fora da barra no lugar de "Concluído".

## [3.54.0] - 2026-11-13 20:00
- Projetos, linha do tempo: removidos o check e a linha esverdeada da etapa concluída; em 100% a barra mostra "100%" do lado de fora (no lugar de "Concluído"). A frase "Concluída em dd/mm" continua no detalhe.

## [3.53.1] - 2026-11-13 19:00
- Etapa concluída: o círculo com check antes do nome passou de 20 px para 15 px (ícone de 12 para 9 px).

## [3.53.0] - 2026-11-13 18:00
- Projetos, linha do tempo: barra da etapa como medidor com % (Concluído em 100%); etapa concluída com check verde, linha esverdeada e "Concluída em dd/mm"; coluna das etapas mais larga (250 px no computador) com detalhe em fonte menor e numa linha; etapa recolhida mostra só o nome; recolhido/aberto fica salvo no projeto (p.collapsedStages). No celular o check da etapa não aparece (falta espaço); a barra e a linha esverdeada sim.

## [3.52.1] - 2026-11-13 17:00
- Correção (Projetos, linha do tempo): o hover da tarefa só pintava a área da barra porque a coluna do nome tem fundo próprio. Agora a coluna do nome (e a linha Nova tarefa) acompanham o hover. Funciona também no modo escuro.

## [3.52.0] - 2026-11-13 16:00
- Projetos: ordem manual das etapas. Alça em cada etapa (linha do tempo e lista de etapas do celular) para arrastar, com linha azul indicando onde cai; setas do teclado movem uma posição. A ordem fica em p.stageOrder, vale no resumo e no relatório, etapa nova entra no fim e "voltar à ordem por data" restaura o automático. Arrastar rola a tela sozinho perto da borda.

## [3.51.0] - 2026-11-13 15:00
- Projetos, linha do tempo: a barra de cada tarefa virou um medidor com a porcentagem de avanço (subtarefas concluídas). Parte escura = feito, número dentro da barra (fora, à direita, em barras curtas). Concluída = 100%; sem subtarefas = 0%.

## [3.50.1] - 2026-11-13 14:00
- Correção (Projetos): abrir uma tarefa, marcar uma etapa ou mudar o filtro refazia a tela e zerava a rolagem, levando o projeto ao topo. Agora o render guarda a rolagem da tela e devolve, se continua no mesmo projeto. Teste reproduz o salto (cerca de 1000 px antes da correção) no computador e no celular.

## [3.50.0] - 2026-11-13 13:00
- Tarefas: marcar uma subtarefa como concluída muda a tarefa de Não iniciado para Em andamento automaticamente. Desmarcar não volta o status; tarefas em Em andamento ou Concluída não mudam.

## [3.49.5] - 2026-11-13 12:00
- Correção (modo escuro, painel da tarefa): a caixa do Retomar em tinha fundo igual ao do campo, e o título ficava dentro dela, diferente do Prazo. Agora a caixa é transparente e o título tem a mesma cor do Prazo. Teste confere caixa, campo e título nos dois temas, no computador e no celular.

## [3.49.4] - 2026-11-13 11:00
- Modo escuro: o alerta Retomada vencida (sino) agora tem fundo vermelho translúcido, letra rosa clara e borda fina, diferente do Prazo vencido (relógio), que segue vermelho sólido. Modo claro sem mudança.

## [3.49.3] - 2026-11-13 10:00
- Biblioteca, páginas HTML: Editar e Substituir arquivo viraram uma só opção. A janela Editar mostra o arquivo atual, permite escolher/soltar outro (aviso de que substitui ao salvar, botão Salvar e substituir) e edita título, espaço e coleção. O item de menu Substituir arquivo e a janela de comparação saíram. O endereço da página não muda.

## [3.49.2] - 2026-11-13 09:00
- Biblioteca, atalhos: clicar num atalho de página HTML abre direto em nova aba (/app/pagina/<id>); links abrem o site e skills abrem na Biblioteca.

## [3.49.1] - 2026-11-13 08:00
- Biblioteca: limite de cada página HTML aumentado de 1 MB para 1,5 MB (mensagens e teste atualizados).
- Biblioteca: o conteúdo subiu cerca de 30px no computador (menos respiro no topo e removida uma barra vazia que ocupava espaço); no celular, 14px.

## [3.49.0] - 2026-11-13 02:00
- Biblioteca: arrastar a linha de um item (alça de seis pontos) até uma coleção ou um espaço na lateral move o item; Esc cancela. Soltar fora não muda nada.
- Biblioteca: Mover para… no menu de link, skill e página HTML (lista de coleções de todos os espaços; serve no celular, onde a alça não aparece).
- Atalhos: botão Ordenar liga o modo de organizar (mostra todos os favoritos; arrastar ou setas ← →). A ordem fica salva (state.libQuickOrder); favoritos novos entram depois dos ordenados.

## [3.48.2] - 2026-11-13 01:00
- Revisão geral (celular e computador, claro e escuro): sem erros de console e sem rolagem lateral em nenhuma tela.
- Correção: a janela de notificações no celular saía cortada pela esquerda; agora ocupa a largura da tela.
- Correção: na semana do calendário (celular) as agendas mostravam horário quebrado letra por letra; o horário foi escondido nos blocos estreitos.
- Correção: o voltar das Configurações (celular) estava com pouco contraste no modo escuro.
- Testes: smoke das telas e das janelas/menus (erro de console e rolagem lateral).

## [3.48.1] - 2026-11-13 00:10
- Projetos: Ordenar escolhe clicando na linha (sem seletor) e a escolha fica salva (state.projectSort).
- Correção: as linhas do Ordenar (Notas e Projetos) estavam com a fonte grande; voltaram ao tamanho dos outros filtros (13px).

## [3.48.0] - 2026-11-12 23:40
- Biblioteca: faixa de atalhos no topo com os favoritos (links primeiro, até 6, "Ver todos" abre o filtro Favoritos). Link abre o site em outra aba; skill e página HTML abrem o item. Respeita o espaço escolhido e some com um item aberto ou sem favoritos. No celular, rola para o lado.

## [3.47.0] - 2026-11-12 23:00
- Calendário: clicar numa faixa de horário (semana e dia) abre o cadastro com o início naquele horário (de 15 em 15 min) e fim 1 h depois.
- Agenda: mudar a data/hora de início desloca o fim na mesma duração; o fim não pode ficar antes do início (mínimos nos campos e correção automática).
- Notas: Ordenar escolhe clicando na linha (sem seletor) e a escolha fica salva (state.notesSort).
- Biblioteca, skill: busca dentro do texto (marca, conta e anda entre resultados, nos dois modos); botão Copiar removido; Excluir com fundo vermelho; trocar de espaço fecha o item aberto de outro espaço.
- ROADMAP: backlog do cadastro de pessoas.

## [3.46.0] - 2026-11-12 22:00
- Modo Foco (só celular): botão Foco no topo (não entra no menu). Ligado, mostra a tarefa de agora (atrasadas, depois as de hoje por horário e prioridade) com Concluir, Adiar (amanhã, próxima semana, escolher data) e Pular; lista Depois; anel do dia; reunião que começa em até 30 min toma o lugar do cartão. Estados: dia sem tarefas, tudo feito, modo escuro. Respeita o espaço; a escolha fica no aparelho.

## [3.45.0] - 2026-11-12 21:00
- Biblioteca: tipo Páginas HTML. Importar .html (até 1 MB, arquivo único), abrir dentro do app num quadro isolado (sandbox sem acesso aos dados do app), Tela cheia, Nova aba (/app/pagina/<id>, só a página na janela), baixar, substituir o arquivo (com aviso), editar título/coleção, favoritar e excluir.

## [3.44.0] - 2026-11-12 19:30
- Links: o globo ficou junto do endereço e o botão azul "Abrir" (só o ícone no celular) foi para o fim da linha.
- Coleção com busca: ao novo link, à tela do link e ao editor de skill, o campo Coleção agora pesquisa e permite criar coleção na hora (na raiz ou dentro da escolhida, respeitando 3 níveis).

## [3.43.0] - 2026-11-12 18:40
- Biblioteca: o campo de busca ficou menor e foi para o topo, à esquerda do botão Novo (no celular, na mesma linha do Novo).

## [3.42.0] - 2026-11-12 08:20
- Celular: a Visão geral saiu do menu de baixo e o endereço inicial abre Tarefas. No computador continua igual.
- Projetos: removida a aba Lista; ficam Etapas e Linha do tempo (quem tinha Lista guardada cai na Linha do tempo).

## [3.41.0] - 2026-11-11 23:59
- Biblioteca, links: clicar na linha abre a tela do item (editar, abrir site, copiar, excluir); o ícone de globo na linha abre o site. O título deixou de ser link.
- Biblioteca: o botão "Novo" abre o quadro "O que você quer criar?"; a barra de colar link foi retirada.
- Skills: importar .md por cima (com aviso de substituir, comparando linhas/palavras/caracteres) e o texto vai para o editor sem salvar; ícone de baixar .md na linha; modos Código e Visualização (Markdown aplicado, seguro) com a escolha salva.

## [3.40.0] - 2026-11-11 23:59
- Biblioteca: tipo Skills (texto em Markdown). Criar, importar .md (vários de uma vez, até 1 MB cada), ver com números de linha e contador (linhas, palavras, caracteres), copiar, exportar .md, editar, favoritar, buscar pelo conteúdo e excluir. Sem versionamento.

## [3.39.0] - 2026-11-11 23:59
- Biblioteca (nova): guarda links colando o endereço no campo do topo; coleções em até 3 níveis por espaço; favoritos; busca; editar, mover e excluir. Tipos fixos no rodapé da lateral (por ora só Links; os demais aparecem como "em breve"). No celular, as coleções abrem numa janela. Dados em libFolders e libItems.

## [3.38.2] - 2026-11-11 23:59
- Notificações: a "Agenda de hoje" pode ser dispensada por hoje (x em cada item e "Dispensar todas"), com Desfazer; guardado nos dados. Tarefas continuam fixas.

## [3.38.1] - 2026-11-11 23:59
- Projetos, painel da etapa: "Nova tarefa" e "Editar" embaixo da lista (lado a lado); a lista de tarefas tem altura limitada e rola por dentro.

## [3.38.0] - 2026-11-11 23:59
- Projetos: painel da etapa com "Nova tarefa" e "Editar" lado a lado, no topo.
- Projetos: o chip do projeto na tarefa abre as etapas do projeto, com "Alterar projeto…" e "Ir até o projeto".
- Projetos: tarefa de projeto exige etapa ao criar ("Nova tarefa" do projeto pergunta qual; uma só etapa usa direto). Tarefas antigas sem etapa não mudam.

## [3.37.8] - 2026-11-11 23:59
- Celular, Configurações: voltar do aparelho sai da opção para a lista (antes saía das Configurações).

## [3.37.7] - 2026-11-11 23:59
- Celular, Calendário (visão Dia): botão Hoje de volta, ao lado de Personalizar; setas continuam ocultas.

## [3.37.6] - 2026-11-11 23:59
- Celular: alça de arrastar (subtarefas, tags, espaços) com área de toque maior.

## [3.37.5] - 2026-11-11 23:59
- Recorrência: a janela não pula mais para o canto superior esquerdo quando o painel da tarefa é redesenhado com ela aberta.

## [3.37.4] - 2026-11-11 23:59
- Modo escuro: campo Nome do perfil segue o tema (estava branco). Varredura das telas principais não achou outros campos.

## [3.37.3] - 2026-11-11 23:59
- Modo escuro: o texto digitado no campo de nova subtarefa fica visível (estava escuro sobre escuro).

## [3.37.2] - 2026-11-11 23:59
- Modo escuro: o campo de buscar tags deixa de ficar branco.

## [3.37.1] - 2026-11-11 23:59
- Tarefa: a linha colorida no topo do detalhe usa a cor da prioridade.

## [3.37.0] - 2026-11-11 23:59
- Celular, Calendário: abre sempre em Agenda; na visão Dia o calendário do mês fica no topo para escolher a data (sem Hoje e setas). No computador segue a preferência da pessoa.
- Celular: Configurações em duas telas (lista de opções e, ao tocar, a tela da opção com "‹ Configurações" para voltar).

## [3.36.0] - 2026-11-10 23:59
- Configurações: menu lateral com cantos mais quadrados (itens 4px, caixa 8px).
- Modo escuro: hover do menu só muda a cor da fonte e do ícone para branco, sem fundo.

## [3.35.1] - 2026-11-10 23:59
- Tarefa (computador): a barra colorida da prioridade no detalhe encosta no topo do painel, sem a folga de 12px acima.

## [3.35.0] - 2026-11-10 23:59
- Calendário: os espaços marcados na coluna lateral ficam salvos (com os dados) até você desmarcar; espaço novo entra marcado.
- Tarefas: barra de prioridade mais larga (6px no computador, 5px no celular).
- Menu: item Biblioteca (ícone de livros) criado, desativado por enquanto.

## [3.34.1] - 2026-11-10 23:59
- Modo escuro: a barra com a cor da prioridade no início de cada tarefa voltou a aparecer.

## [3.34.0] - 2026-11-10 23:59
- Modo escuro redesenhado: fundo grafite com degradê azul-escuro, azul de marca escuro, verdes, prioridades e alertas mais escuros e contidos; seleção e hover em cinza, azul só no menu.

## [3.33.0] - 2026-11-10 23:59
- Detalhe da tarefa: ícones de duplicar e excluir depois do favorito (excluir pede confirmação, com aviso de que não pode ser desfeito).
- Barra de progresso das subtarefas mais grossa (9px) e em verde claro.

## [3.32.2] - 2026-11-10 23:59
- Correção: tag criada/adicionada pelo painel da tarefa (e da agenda) aparecia com a cor antiga até salvar; agora já nasce no estilo certo.
- Correção: a confirmação de exclusão ficava fora da tela ou não fechava; agora se mantém na tela e fecha ao clicar/tocar fora ou com Esc.

## [3.32.1] - 2026-11-10 23:59
- Celular: cartão de template com nome inteiro e botões em linha própria.

## [3.32.0] - 2026-11-10 23:59
- Espaços, Tags e subtarefas: reordenar arrastando pelo ícone de seis pontos (mouse, toque e teclado), no lugar das setas; ao arrastar, a ordem passa a Personalizada. Subtarefas concluídas ficam no fim e não são arrastadas.
- Templates: seletor de espaço no topo, à direita, como nas Tags.

## [3.31.0] - 2026-11-10 23:59
- Configurações: seletor de espaço com lista própria (cor + nome, sem numeração) nas Tags e nos Templates; "Gerais" no lugar de "Gerais (todos os espaços)".

## [3.30.0] - 2026-11-10 23:59
- Configurações: Espaços com paleta de cores, contagem de tarefas, agendas, notas e projetos, e adição pelo topo (mesmo estilo das Tags).
- Remover espaço agora move também as agendas e os projetos; textos de apoio das Tags e dos Espaços atualizados.

## [3.29.0] - 2026-11-10 23:59
- Configurações: menu em grupos (Conta, Organização, Sistema) com contagem de espaços, tags e templates.
- Tags: seletor de espaço no topo, paleta de cores no lugar do seletor nativo, tag com prévia e quantidade de tarefas.

## [3.28.0] - 2026-11-10 23:59
- Celular: Visão geral mais compacta (indicadores em uma linha, cartão Hoje menor, menos espaço entre cartões).

## [3.27.0] - 2026-11-10 23:59
- Tarefas: removido o alerta "Hoje" (prazo e retomada); ficam só os alertas "Vencida" (relógio no prazo, sino na retomada).

## [3.26.0] - 2026-11-10 23:59
- Celular: compactação do topo (botões lado a lado), Visão geral, Notas, Calendário (cabeçalho em menos linhas, sem título repetido e com menos margem) e pesquisa (sem legenda de teclas).

## [3.25.0] - 2026-11-10 23:59
- Tarefas (celular): visual compacto estilo aplicativo; linha só com título, data, projeto e alerta de prazo (sem retomada, tags, progresso e recorrência).
- Tags: estilo suave (fundo claro na cor da tag), igual na lista e no detalhe da tarefa.

## [3.24.0] - 2026-11-10 23:50
- Tarefas: status ao lado do título; alertas de prazo com relógio (Vencida/Hoje, cor cheia) e de retomada com sino (Vencida/Hoje, cor invertida); retomada futura continua como etiqueta.

## [3.23.2] - 2026-11-10 23:00
- Tarefas: subtarefas com anel de progresso + contador (sem barra e sem porcentagem).

## [3.23.1] - 2026-11-10 22:00
- Tarefas: subtarefas com contador + barra de progresso + porcentagem no fim (no celular, só o contador).

## [3.23.0] - 2026-11-10 21:00
- Projeto (computador): Linha do tempo como visão fixa (sem Etapas/Linha do tempo/Lista); botão Editar com ícone no topo; descrição no começo do Resumo; removido o "Editar projeto" do fim do Resumo. No celular as visões continuam.

## [3.22.2] - 2026-11-10 20:00
- Pesquisa: não filtra mais a lista de Tarefas (resultados só no painel da pesquisa); removido o link "Ver na lista".
- Tarefas: contador de subtarefas volta a "feitas/total" (a porcentagem fica na dica ao passar o mouse).

## [3.22.1] - 2026-11-10 19:00
- Tarefas: nome do projeto elástico na linha (usa o espaço disponível e encurta só quando necessário).

## [3.22.0] - 2026-11-10 18:00
- Tarefas: "Sem data" com ícone de calendário; comentários antes do ícone de recorrência; subtarefas só com a porcentagem; tags com fundo cheio e contraste automático (também no detalhe da tarefa).

## [3.21.0] - 2026-11-10 16:00
- Tarefas (computador): linha em duas linhas, com o título em cima e as informações embaixo (prazo, subtarefas, tags, projeto, recorrência).

## [3.20.0] - 2026-11-10 14:00
- Pesquisa: novo layout por seções (Tarefas, Agenda, Notas), cada tipo com suas informações; chips Agendas passadas/Concluídas no topo; link "Ver na lista"; legenda de teclas; destaque do termo legível no tema escuro.

## [3.19.1] - 2026-11-10 11:00
- Pesquisa: ao abrir uma tarefa pelo resultado, o termo permanece e a lista de Tarefas fica filtrada, com a tarefa selecionada.
- Topo: seletor de espaço 20% mais estreito (170→136 px; 140→112 px em telas médias).

## [3.19.0] - 2026-11-10 09:00
- Pesquisa: agendas anteriores a hoje ficam ocultas; chips "Agendas passadas" e "Concluídas" abaixo das abas mostram cada grupo no fim da lista. Agenda de hoje e repetições ativas continuam aparecendo.

## [3.18.6] - 2026-11-09 11:00
- Detalhe da tarefa: correção do ajuste anterior; com lista longa o painel ficava travado pelo sticky. Agora sobe 24 px de verdade e segue fixo na rolagem.

## [3.18.5] - 2026-11-09 10:00
- Detalhe da tarefa (tela de Tarefas): painel 25 px mais acima (altura ajustada para manter a base).

## [3.18.4] - 2026-11-09 09:00
- Limpeza de código morto: 16 funções/constantes sem uso, importações não usadas e cerca de 300 regras de CSS de telas que não existem mais (painel antigo, cartões de projeto, resumo antigo). Sem mudança visível.

## [3.18.3] - 2026-11-08 23:40
- Tags e Templates: seletor de espaço no topo com contagem; selo do espaço em cada template.
- Tarefas: tarefa selecionada com fundo azul claro (como a nota), sem borda.

## [3.18.2] - 2026-11-08 23:10
- Configurações: Arquivo/Backup e Integrações unificados no menu "Dados e integrações".
- Calendário: a seleção de espaços marcados é mantida ao trocar de espaço no menu.

## [3.18.1] - 2026-11-08 21:40
- Calendário: título "Calendário" com o período embaixo; espaços com caixa de seleção para ver vários ao mesmo tempo.
- Detalhe da tarefa: indicador de cor 3 px mais grosso e topo (título e criada em) fixo na rolagem.

## [3.18.0] - 2026-11-08 20:00
- Calendário: nova visão Agenda; coluna esquerda com mini calendário, espaços e opções Mostrar em todas as visões; topo em uma linha com Novo evento; estrela de favorita do painel da tarefa só com contorno.

## [3.17.0] - 2026-11-09 15:00
- Projeto no celular: cabeçalho de duas linhas, seletor Etapas / Linha do tempo / Lista, etapas em cartões com as tarefas dentro, botão flutuante de tarefa e Nova etapa no menu ⋮.

## [3.16.0] - 2026-11-09 12:00
- Projeto aberto: cabeçalho enxuto no lugar do topo, linha do tempo à esquerda e resumo (indicadores, próximas tarefas, descrição) numa coluna à direita, com botão "Voltar" claro; detalhe da tarefa 30% mais largo (468 px) e 10 px mais acima, e a coluna do resumo do projeto com a mesma largura.

## [3.15.0] - 2026-11-09 10:00
- Projetos: lista enxuta com filtros Status e Ordenar no topo e resumo do projeto encaixado à direita (clique seleciona, duplo clique ou "Abrir projeto" abre); no celular, toque abre o projeto.

## [3.14.11] - 2026-11-09 08:00
- Notas: o layout novo (cadernos | lista | editor, filtros no topo) passa a valer a partir de 769 px, inclusive no modo desktop do celular.

## [3.14.10] - 2026-11-08 22:00
- Notas: removido o seletor de Espaço dos filtros (a troca fica no menu do topo).
- Notas (computador): cadernos mais estreitos, lista de notas mais larga (420 px), área da nota 14 px mais acima e contagens dos cadernos alinhadas com a de "Todas as notas".

## [3.14.9] - 2026-11-08 21:30
- Celular: em Tarefas, filtros 20px mais abaixo do nome da página e grupos mais perto dos filtros.

## [3.14.8] - 2026-11-08 21:00

### Changed

- Celular: topo de Tarefas e de Notas idênticos — sem linha divisória, fundo transparente e o mesmo espaçamento (14 px) acima e abaixo; título e botão na mesma posição.

## [3.14.7] - 2026-11-08 20:30

### Changed

- Celular, Tarefas: mais espaço antes e depois do título de cada grupo (Favoritos, Vencida, Vence hoje...).
- Celular, Notas: sem a linha divisória entre o título da página e os filtros.

## [3.14.6] - 2026-11-08 20:00

### Changed

- Celular, Visão geral: saudação (17 px) e subtítulo (11,5 px) menores; no celular o subtítulo mostra só a data. O computador não muda.
- Celular, Notas: mesmo espaço entre o título e o conteúdo que em Tarefas.

## [3.14.5] - 2026-11-08 19:30

### Changed

- Celular, Tarefas: mais espaço entre o nome da página e os chips de filtro (12 px) e entre o topo e o início da lista (24 px, igual a Notas).

## [3.14.4] - 2026-11-08 19:00

### Changed

- Celular: mais espaço acima do nome da página em Tarefas e Notas (padding de topo de 14 px nas duas).

## [3.14.3] - 2026-11-08 18:30

### Changed

- Celular: topo de Tarefas no mesmo padrão do de Notas (nome da página e números numa linha só, fonte menor, linha divisória), com "Nova tarefa" ao lado e os chips de filtro abaixo. O computador não muda.

## [3.14.2] - 2026-11-08 18:00

### Changed

- Celular, Tarefas: o botão flutuante "Nova tarefa" saiu; o botão fica no topo, na linha do título (como em Notas), com os chips de filtro logo abaixo. Menus de Agrupar por / Prioridade / Tags abrem abaixo dos chips, por cima da lista; resumo do título numa linha só.

## [3.14.1] - 2026-11-08 17:30

### Changed

- Celular, Tarefas: os filtros existentes (Agrupar por, Prioridade, Tags, Projetos e Concluídas) passam para o padrão de chips do novo layout — "Agrupar por" em azul e os demais azuis quando ativos. Os chips Todas/Hoje/Atrasadas/Favoritas criados na 3.14.0 foram removidos (o agrupamento já separa vencidas, hoje e próximos).

## [3.14.0] - 2026-11-08 17:00

### Changed

- Celular, Tarefas: chips de visão no padrão de Notas (Todas, Hoje, Atrasadas, Favoritas, com contador) que filtram a lista; "Nova tarefa" vira botão flutuante, sempre à vista; troca Lista/Kanban escondida.
- Celular, Notas: chips de cadernos com ícone, rótulo "Cadernos" com "+ Novo caderno" sempre visível e, com um caderno escolhido, "Renomear" e "Excluir".
- Celular: estrela de favorito sempre visível (cinza quando não é favorita) nas listas de notas e de tarefas.

## [3.13.1] - 2026-11-08 16:00

### Fixed

- Celular: a lista de notas (3.13.0) não rolava com muitas notas, porque a área das Notas tinha a rolagem bloqueada. Agora a lista rola; o editor em tela cheia mantém a própria rolagem.

## [3.13.0] - 2026-11-08 15:30

### Changed

- Notas no celular: abre numa lista com chips de cadernos (Todas, um por caderno) e notas com título, prévia, caderno e data; favoritas primeiro. A nota abre em tela cheia entre a barra de cima e o menu de baixo, com "‹ Notas" para voltar e a barra de formatação fixa embaixo. A gaveta de cadernos e o modo foco do celular saíram (o computador não muda).

## [3.12.3] - 2026-11-08 14:30

### Changed

- Estrela de favorito das listas de notas e de tarefas sem preenchimento: contorno grosso âmbar quando favorita; contorno cinza ao passar o mouse quando não é.

## [3.12.2] - 2026-11-08 14:00

### Changed

- Nota aberta: ações (duplicar, favoritar, baixar) em ícones soltos, sem a caixa cinza, com divisor antes do Excluir em vermelho; a estrela fica dourada quando favorita.
- Filtros das Notas: ícones do modelo em Ordenar e Espaço e rótulo "Espaço: <nome>".

## [3.12.1] - 2026-11-08 13:30

### Changed

- Notas (computador largo): coluna de cadernos como no modelo — sem o botão redondo "+" (o "+ Novo caderno" fica no fim da lista e já seleciona o caderno criado) e o cabeçalho por espaço só aparece com cadernos em mais de um espaço.

## [3.12.0] - 2026-11-08 13:00

### Changed

- Notas (a partir de 1100 px): três colunas — cadernos (270 px, com "Todas as notas" e contadores), lista de notas com título, prévia, caderno e data (favoritas primeiro) e o editor. Filtros no topo no padrão de Tarefas: Ordenar (Atualização, Criação, Título, Manual), Tags (várias) e Espaço. Em telas menores e no celular continua o fluxo anterior (cadernos com as notas dentro).

## [3.11.0] - 2026-11-08 12:00

### Changed

- Celular: lista de tarefas em linhas compactas (sem cartões arredondados) e detalhe da tarefa em tela cheia entre a barra de cima e o menu de baixo, com botão "‹ Tarefas" para voltar e barra fixa com "Comentar" e "Concluir tarefa" (ou "Reabrir"). Campos do detalhe no visual compacto, em duas colunas.
- Celular: o seletor de espaço fica centralizado na barra de cima (nome comprido com reticências).

## [3.10.0] - 2026-11-08 11:00

### Added

- Tela de Tarefas (a partir de 1100 px): com nenhuma tarefa aberta, a coluna da direita mostra o "Resumo do dia" (anel de andamento, abertas, vencidas, feitas hoje, retomar hoje, barra por prioridade, próximas tarefas e agenda de hoje), respeitando o espaço escolhido. Ao abrir uma tarefa, o detalhe ocupa o lugar do resumo.

## [3.9.2] - 2026-11-08 10:30

### Changed

- Detalhe da tarefa aberto fora da tela de Tarefas (ex.: Projetos): mesmo tamanho (390 px) e mesma posição do painel encaixado de Tarefas, sobreposto; o conteúdo da página não é reduzido.

## [3.9.1] - 2026-11-08 10:00

### Fixed

- Detalhe da tarefa aberto fora da tela de Tarefas (por exemplo, a partir de um projeto) aparecia no fim da página por causa do painel encaixado da 3.9.0. Agora só a tela de Tarefas usa o painel encaixado; nas outras o detalhe fica sobreposto, com os campos novos e compactos.

## [3.9.0] - 2026-11-08 09:00

### Changed

- Detalhe da tarefa (computador largo, a partir de 1100 px): painel encaixado ao lado da lista (390 px, sem flutuar), com campos cinza claros de 30 px, rótulos pequenos, prioridade colorida e textos de 12 px. Em telas menores continua sobreposto como antes.

## [3.8.1] - 2026-11-08 08:00

### Changed

- Topo de todas as páginas padronizado (computador): sem linha divisória, mesma altura (70 px), título, subtítulo e botões na mesma posição.

## [3.8.0] - 2026-11-08 07:00

### Changed

- Tarefas: "Nova tarefa" na linha dos filtros, à direita do seletor Lista/Kanban; "Mostrar concluídas" vira "Concluídas" em telas até 1500 px.
- Visão geral: Período no mesmo estilo dos filtros de Tarefas e "Novo item" ao lado dele, na mesma linha.
- Seletor de espaço: ao passar o mouse (ou focar/abrir), contorno azul com halo suave e seta azul, no lugar do fundo cinza.

## [3.7.5] - 2026-11-08 06:30

### Changed

- Visão geral: no cartão Status das tarefas, "Concluídas (no mês)" virou só "Concluídas" (o período já aparece no filtro).

## [3.7.4] - 2026-11-08 06:00

### Changed

- Filtros da lista de tarefas (Projetos, Prioridade, Tags) só oferecem o que existe no espaço selecionado; filtros que sobram de outro espaço são descartados ao trocar.
- Seletor de espaço do topo maior e de largura fixa, com reticências quando o nome é grande.
- Painel da tarefa: "+ início" no extremo direito do bloco Prazo.
- Busca recolhida com a caixa exata do ícone (o fundo ao passar o mouse não invade mais o sino); ícones do canto alinhados.
- Grupo "Favoritos" sem o ícone de estrela no título (a estrela fica só nas tarefas).

## [3.7.3] - 2026-11-08 05:30

### Changed

- Ícone de comentários da tarefa movido para a direita, antes do status.

## [3.7.2] - 2026-11-08 05:00

### Changed

- Filtro de projetos da lista de tarefas virou o botão "Projetos" (seleção de um ou mais projetos, mais "Sem projeto"), no estilo de Tags e Prioridade; entra também no "Limpar filtros".
- Data e hora do prazo logo depois do nome da tarefa (com o ícone de comentários antes da data).
- Painel da tarefa: "Prazo (entrega)" virou só "Prazo".

## [3.7.1] - 2026-11-08 04:30

### Changed

- Linha de tarefa sem o espaço, status só em texto (sem fundo cinza) e ícone de comentários antes da data.

## [3.7.0] - 2026-11-08 04:00

### Changed

- Fixar tarefa virou Favoritar: estrela à direita da linha (aparece ao passar o mouse; dourada quando favorita), grupo "Favoritos" no topo e mesma estrela no painel da tarefa. O dado continua o mesmo (tarefas já fixadas viram favoritas).
- Linha de tarefa em uma só linha: título e marcadores à esquerda; espaço, prazo, status, situação (Hoje/Vencida), estrela e menu à direita. A margem de 30 px do alfinete saiu.

## [3.6.5] - 2026-11-08 03:00

### Changed

- Margens laterais de 44 px e topo mais enxuto também na Visão geral, Notas, Projetos, Calendário e Configurações (computador), no mesmo padrão de Tarefas.

## [3.6.4] - 2026-11-08 02:30

### Changed

- Botões de criar (Novo item, Nova nota, Novo projeto, Novo evento) com o mesmo tamanho do "Nova tarefa" com a setinha (144 x 32 px); o seletor de período da Visão geral acompanha.

## [3.6.3] - 2026-11-08 02:00

### Changed

- Título e subtítulo de todas as páginas no mesmo padrão da Visão geral (computador): título 27 px, subtítulo 13,5 px, com mais respiro no topo.
- Tarefas: margens laterais maiores (título e lista alinhados), linhas da lista totalmente quadradas e mais altas (42 px), nomes dos grupos menores.
- Busca, notificações e conta no topo com caixas do mesmo tamanho e espaçamento igual entre os centros.

## [3.6.2] - 2026-11-08 01:00

### Changed

- Lista de tarefas compacta (computador): linhas de cerca de 36 px, cantos mais retos (raio 6), selo Vencida/Hoje com cantos retos e barra de prioridade mais fina. No celular nada muda.
- "Nova tarefa" mais no alto do cabeçalho de Tarefas.

## [3.6.1] - 2026-11-08 00:30

### Changed

- Botões de criação com "Novo/Nova" na frente: Novo item, Nova tarefa, Nova nota, Novo evento, Novo projeto e Nova etapa.
- Em Tarefas (computador), "Nova tarefa" fica na linha de cima, acima dos filtros; no celular continua na mesma linha rolável.
- Visão geral: sombra dos cartões (gráficos e indicadores) mais suave; botões com sombra um pouco mais marcada.

## [3.6.0] - 2026-11-07 23:59

### Changed

- O botão "+" redondo do topo foi substituído por um botão em cada tela: "+ Tarefa", "+ Nota", "+ Evento", "+ Projeto" (e "+ Etapa" dentro de um projeto). Na Visão geral é o "+ Item", pequeno, acima do seletor de Período, e abre o menu com tarefa, evento, nota e projeto.
- Topo da tela Tarefas sem a caixa de fundo: título com o resumo embaixo, filtros em pílulas, "+ Tarefa" e a troca Lista/Kanban (Kanban visível, ainda desativado).
- "Tasks" ao lado do logo um pouco menor e mais forte.

## [3.5.1] - 2026-11-07 23:30

### Changed

#### Visão geral no celular

- Nova ordem dos cartões: Hoje, indicadores, Tarefas, Agenda, Compromissos, Status, Conclusões por dia, Próximos prazos, Projetos, Espaços e Tarefas importantes.
- Indicadores (Abertas, Em andamento, Atrasadas e Concluídas 7d) em grade 2x2 com ícone, no lugar da faixa que se quebrava de forma desigual. "Sem prazo" e "Sem data de retomada" viram duas linhas de aviso tocáveis (só aparecem quando há tarefas).
- Cartão Hoje enxuto, com um anel que mostra o andamento do dia (feitas hoje / a fazer + feitas) ao lado do número.
- Lista de tarefas legível: título inteiro (quebra em vez de cortar), espaço e prazo na linha de baixo, prioridade à direita e "Retomar" só com o ícone ↻.
- No computador nada muda (a faixa de indicadores continua no cartão Hoje).


## [3.5.0] - 2026-11-07 23:00

### Added

#### Visão geral

- **Mapa de compromissos**: calendário do mês em que cada dia é pintado em cinco níveis conforme o número de itens (prazos de tarefas em aberto + eventos). Balão com o detalhe ao passar o mouse ("5 itens · 3 prazos e 2 eventos"), clique abre o dia no calendário, setas trocam de mês, total do mês na legenda e dia de hoje destacado. Respeita o filtro de espaço e o dia de início da semana configurado.

### Changed

- A **Agenda** foi para o lugar do cartão "Retomar hoje" (última coluna de baixo) e o mapa de compromissos ocupa o lugar antigo da Agenda. O cartão "Retomar hoje" saiu; as retomadas seguem sinalizadas na tabela de tarefas e no chip "para retomar" do cartão Hoje.
- Topo da Visão geral: saudação grande com a frase embaixo, solta no fundo (sem a barra de divisão) e o filtro de período ao lado.
- Marca no topo um pouco menor (DOUNO e Tasks).
- Botão de espaço no topo: "ESPAÇO" pequeno em cima do nome, com a cor na frente, entre divisores (no celular, só cor e nome).
- Fundo do modo claro totalmente branco; na Visão geral os cartões perdem a borda e ganham sombra leve. O modo escuro mantém as bordas.


## [3.4.1] - 2026-11-07 22:30

### Changed

#### Calendário

- No celular (tela estreita) o calendário abre sempre na visão **Dia**, de hoje, independente da visão escolhida no computador. Trocar a visão no celular vale só naquele momento: não altera a escolha do computador nem a por espaço, e ao reabrir o calendário volta para Dia.


## [3.4.0] - 2026-11-07 22:00

### Changed

#### Layout

- Fundo do modo claro liso, em cinza quase branco (sem o degradê azul). O modo escuro não mudou.
- Marca no topo maior (DOUNO e Tasks), com o ícone D igual.
- Seletor de espaço de volta na barra do topo (em todas as telas), com a etiqueta "Espaço" e a cor do espaço na frente, sem ícone e sem a borda arredondada. Enquanto a busca está aberta ele some para o campo caber. O topo se adapta a telas médias (rótulos das abas e da marca saem em janelas estreitas).
- Campo de busca: sem o contorno escuro do navegador ao abrir; borda clara e suave.

#### Visão geral

- A tabela de tarefas (Hoje, Atrasadas, Próximas) junta prazo e retomada: tarefas com retomada hoje (ou antes) aparecem em Hoje, e com retomada nos próximos 7 dias em Próximas, com a etiqueta "Retomar" e, sem prazo, a data de retomada na coluna Prazo.


## [3.3.0] - 2026-11-07 21:00

### Added

#### Aplicativo instalável

- Aviso no canto da tela (primeira abertura no navegador) sugerindo instalar o app: botão "Instalar" abre a instalação do navegador; "Agora não" ou fechar o esconde por 30 dias. Não aparece depois de instalado (evento `appinstalled`) nem quando o app já está aberto como aplicativo, e espera a tela estar livre (sem login, boas-vindas ou janelas abertas). No iPhone (Safari), que não tem o botão automático, mostra a dica "Compartilhar > Adicionar à Tela de Início". No celular o cartão fica acima da barra de baixo.


## [3.2.0] - 2026-11-07 20:00

### Added

#### Uso sem internet

- Alterações feitas sem conexão ficam marcadas como pendentes no aparelho e **não são mais trocadas pelo que está na nuvem** ao reabrir o app. Ao conectar, a escrita mescla (três vias, item a item) com o que mudou em outros aparelhos e envia. A "base" da mesclagem (última versão vista da nuvem) agora é guardada no aparelho.
- Aviso "Sem conexão" no topo (neutro, com o ícone de sem sinal) e aviso "Conexão de volta. Suas alterações foram sincronizadas." quando volta. Sem internet, o app nem tenta enviar (menos erros e novas tentativas inúteis); ao voltar a conexão ele renova a sessão e envia na hora.
- Com o token de acesso vencido e sem internet, o app usa a sessão guardada no aparelho em vez de mostrar a tela de login.
- O service worker agora também guarda o script do Supabase (CDN) para o aplicativo abrir sem internet.
- Sair da conta, excluir a conta ou trocar de conta limpam os marcadores de sincronização.


## [3.1.0] - 2026-11-07 19:00

### Added

#### Aplicativo instalável (PWA)

- Manifesto (`manifest.webmanifest`), ícones (192, 512 e maskable), metatags (cor do tema, ícone da Apple) e service worker (`sw.js`). O app pode ser instalado pelo navegador e abre em janela própria. O service worker usa rede primeiro e só serve a cópia guardada se não houver rede; `/api`, `version.json` e outros domínios ficam de fora. Só é registrado no site publicado (não em localhost).


## [3.0.0] - 2026-11-07 17:00

### Changed

#### Layout

- Menu de telas no topo (Visão geral, Tarefas, Notas, Projetos, Calendário) no lugar da barra lateral escura. No celular o mesmo menu fica numa barra fixa embaixo, como num aplicativo.
- Marca oficial (ícone D + DOUNO + Tasks) alinhada no topo. A busca virou um ícone que abre o campo (atalho Ctrl+K). Ajuda, Modo escuro e Sobre foram para o menu da conta.
- Faixa de título abaixo do topo: saudação e data na Visão geral, nome e contadores nas demais telas, com o filtro de espaço.
- Visão geral refeita, compacta: cartão Hoje com gráfico de 14 dias, status das tarefas (rosca), agenda, tabela de tarefas (Hoje, Atrasadas, Próximas) com conclusão direto do painel, conclusões por dia com média, melhor dia e sequência, próximos prazos, projetos (anel de progresso), espaços, tarefas importantes e retomar hoje.

#### Calendário

- O botão "Camadas" virou "Personalizar" (painel "Personalizar o calendário"), onde se escolhe o que aparece, como feriados nacionais e facultativos.

### Added

#### Criar

- Botão "+" redondo no topo com menu: Tarefa, Evento, Nota, Projeto (e Etapa, com um projeto aberto) e "A partir de um modelo". Atalhos T, E, N e P com o menu aberto.
- Filtro de período na Visão geral (últimos 7 dias, este mês, 30 e 90 dias), usado em status das tarefas e conclusões por dia.

### Removed

- Barra lateral escura e botão flutuante "+" (substituído pelo "+" do topo). Os cartões "Tarefas sem data" e "Atividades recentes" saíram da Visão geral; os atalhos de sem prazo e sem retomada continuam na faixa do cartão Hoje.


## [1.21.0] - 2026-11-05 17:00

### Added

#### Conta

- Excluir a própria conta (Perfil › Conta › "Excluir minha conta…"). Janela de confirmação com lista do que será apagado, botão para baixar backup, e-mail e senha. Novo endpoint `api/account/delete.js`: confere token, e-mail e senha no servidor e apaga `outlook_tokens`, `taskin_state` e o usuário do Supabase Auth. A exclusão é imediata e definitiva; depois a pessoa volta para a tela de login.


## [1.20.1] - 2026-11-05 16:00

### Changed

#### Código

- 18 propriedades do `G` agrupadas por assunto no novo módulo folha `estado-ui.js` (`FILTROS`, `NOTAS_UI`, `PAINEL_TAREFA`, `GANTT`). `G` caiu de 60 para 41 propriedades (eram 83).


## [1.20.0] - 2026-11-05 14:00

### Added

- **Desfazer a conclusão de tarefa recorrente**: aviso com botão "Desfazer" por 8 s; devolve a original (com o status anterior e na mesma posição), apaga a próxima ocorrência e tira a conclusão do registro/contagem.
- **Termos de Uso e Política de Privacidade** (minutas em `public/termos.html` e `public/privacidade.html`, com campos [entre colchetes] a preencher e revisão jurídica pendente), linkados no cadastro e em Sobre; `cleanUrls` na Vercel (`/termos`, `/privacidade`).

### Fixed

- Celular: divisores soltos na barra de filtros e texto cortado no campo de busca. Texto de Sobre atualizado (não diz mais "sem servidor").


## [1.19.0] - 2026-11-04 12:00

### Added

#### Primeiro uso

- **Assistente de boas-vindas** (`51-primeiro-uso.js`) para conta sem nenhum dado: passo 1 escolhe o uso (Trabalho, Estudos, Casa e vida pessoal) e cria/renomeia os espaços; passo 2 oferece modelos prontos (opcional); passo 3 cria a primeira tarefa. Pode ser pulado (Esc ou "Pular por agora"). Não abre para quem já tem dados e substitui as Novidades na primeira visita.
- **Cartão "Comece por aqui"** no Resumo, com checklist que se marca sozinho (primeira tarefa, espaços, fixar uma tarefa, Outlook) e botão "Dispensar". Estado em `state.onboarding`.


## [1.18.2] - 2026-11-04 09:00

### Changed

#### Código

- 23 propriedades do objeto global `G` que só um módulo usava viraram variáveis locais desse módulo (autosave e escrita na nuvem em `08-persistencia`, busca em `46-busca-e-notificacoes`, etc.). `G` caiu de 83 para 60 propriedades.
- `supabase/.temp/` passa a ser ignorado pelo git; teste de ordem das subtarefas unificado; teste de fixar não depende mais do dia da semana.


## [1.18.1] - 2026-11-03 22:30

### Changed

- Alfinete de fixar na lista de tarefas aumentado de 13px para 15px.


## [1.18.0] - 2026-11-03 22:00

### Changed

#### Tarefas

- Botão "Template" virou **"Criar de template"**: saiu do grupo de filtros, ganhou destaque (azul claro, divisores) e fica à direita da barra. O menu abre com o título "Criar a partir de um template" e resume cada template (subtarefas, agendas, recorrência).


## [1.17.1] - 2026-11-03 21:30

### Changed

- Alfinete de fixar na lista de tarefas reduzido de 15px para 13px.


## [1.17.0] - 2026-11-03 21:00

### Changed

#### Ícones

- Todos os ícones do sistema (menu, tarefas, painel, notas, calendário, projetos, configurações, busca, editor de texto, topo) migrados do desenho à mão para o **Phosphor Icons** (MIT) via `icon('nome')`. Ficam como estavam: gráficos do Resumo, logos, bolinhas de status, ícones do PDF e o seletor de ícones de projeto (Lucide).
- Menu "Projetos" passou a usar o ícone `kanban`.


## [1.16.2] - 2026-11-03 20:00

### Fixed

#### Tarefas

- Concluir uma tarefa recorrente passa a contar como concluída: é registrada em `state.completedLog` (sincronizado, guarda 400 dias) e entra no "concluídas hoje" do cabeçalho e nas métricas do Resumo, sem criar cópia em Concluídas.


## [1.16.1] - 2026-11-03 19:00

### Changed

- Alfinete de fixar menor, sem fundo (fixadas em cinza-escuro, soltas em cinza claro ao passar o mouse) e com mais distância do início da tarefa.
- Ícones de ajuda e notificações no topo migrados para o Phosphor Icons.


## [1.16.0] - 2026-11-03 18:00

### Changed

#### Tarefas

- **Alfinete de fixar na margem esquerda**, fora do cartão: não ocupa mais espaço entre o círculo e o título. Aparece ao passar o mouse; nas fixadas fica sempre visível (duotone cinza com fundo claro).

#### Ícones

- Início da migração dos ícones desenhados à mão para o **Phosphor Icons** (MIT, mesma biblioteca do Dolfin e do Anora). `scripts/gerar-icones.mjs` (`npm run icones`) gera `assets/js/icones.js` com os ícones usados; `icon('nome', 'peso')` devolve o SVG. Migrados: alfinete e menu ⋮ (lista e painel). O restante migra aos poucos.


## [1.15.5] - 2026-11-03 17:00

### Fixed

#### Tarefas

- Subtarefa nova entra antes das concluídas (que ficam no fim), em vez de ir para depois delas.


## [1.15.4] - 2026-11-03 16:00

### Changed

#### Tarefas

- Alfinete de fixar oculto na lista até passar o mouse na linha (fixadas sempre visíveis; em telas sem mouse fica esmaecido) e com menos espaço entre o círculo de concluir e o título.


## [1.15.3] - 2026-11-03 15:00

### Changed

#### Tarefas

- Alfinete de fixar passa a ficar depois do círculo de concluir na linha da tarefa.


## [1.15.2] - 2026-11-03 14:00

### Changed

#### Tarefas

- **Alfinete de fixar**: passa para a esquerda do círculo de concluir (coluna alinhada, sempre visível). Solto = só contorno; fixado = contorno tracejado com fundo cinza, sem preenchimento. No painel, o botão "Fixar" virou só o ícone, sem borda, ao lado do ⋮. Título do grupo "Fixadas" sem ícone.


## [1.15.1] - 2026-11-03 11:00

### Changed

#### Tarefas

- **Fixar mais discreto**: o alfinete fica sempre visível na linha (contorno quando solta, preenchido em cinza-escuro quando fixada, sem amarelo); título do grupo "Fixadas" em preto com alfinete vermelho; linhas fixadas com o fundo branco padrão.


## [1.15.0] - 2026-11-03 09:00

### Added

#### Tarefas

- **Fixar tarefa no topo** (`task.pinned`): a tarefa fixada sai do seu grupo e vai para o grupo "Fixadas", sempre primeiro, em qualquer agrupamento (prazo, retomada, status, prioridade, tags, espaço). Fixar/soltar pelo alfinete na linha (aparece ao passar o mouse; sempre visível nas fixadas e em telas sem mouse) ou pelo botão "Fixar/Fixada" no painel. Os filtros continuam valendo. Concluir a tarefa solta o alfinete.


## [1.14.2] - 2026-11-02 09:00

### Changed

#### Pesquisa

- As buscas ignoram acentos e maiúsculas (pesquisa geral, lista de tarefas, notas, seleção de tarefas e de tags): "relatorio" acha "relatório" e vice-versa. O trecho encontrado continua destacado no texto original. Helper `fold()` em `10-helpers.js`.


## [1.14.1] - 2026-10-30 23:50

### Changed

#### Painel da tarefa

- O chip do projeto sai da linha do Espaço (onde era cortado na borda do painel) e passa para a linha de "Criada em …". O nome encurta com reticências e o nome completo (projeto · etapa) aparece ao passar o mouse.
- Clicar no chip abre um menu com "Ir até o projeto", que fecha o painel e abre o projeto. Trocar de projeto/etapa e desvincular ficam só no menu ⋮ (o × do chip foi removido).


## [1.14.0] - 2026-10-30 23:30

### Changed

#### Publicação

- O sistema passa a ser empacotado com **Vite** (`npm run build` → `dist/`): os 50 módulos viram um único arquivo minificado (de ~53 requisições para 3, ~115 KB comprimido), com **hash no nome** dos arquivos (`/assets/index-<hash>.js`). Cada deploy gera nomes novos, então o navegador nunca mistura versões antigas e novas.
- `vercel.json`: `buildCommand`, `outputDirectory: dist` e cabeçalhos de cache (`/assets/*` imutável por 1 ano, `/version.json` sem cache).
- O aviso de atualização agora compara a versão carregada com `version.json`, gerado no build; sem ele (rodando sem build) continua lendo `assets/js/00-versao.js`.
- Para desenvolver: `npm install` e `npm run dev` na raiz (servidor do Vite, com as rotas `/app/...`).

#### Testes

- `TEST_DIST=1 npm test` (em `tests/`) roda a suíte contra o resultado do build; o GitHub Actions faz as duas execuções (código-fonte e build).


## [1.13.0] - 2026-10-30 22:30

### Changed

#### Código

- Os 50 arquivos de `assets/js/` passam de scripts globais a **módulos ES**: cada arquivo importa explicitamente o que usa (711 importações) e exporta o que oferece; `assets/js/main.js` é a única entrada (`<script type="module">`). A conversão foi feita por script com análise de escopo (parser), não por busca e troca de texto.
- O que antes era variável global reatribuída em vários arquivos (`state`, `currentView`, filtros, sessão, rascunhos; 82 nomes) agora mora no objeto compartilhado `G` (`assets/js/globais.js`) e é lido/escrito como `G.nome`. Para os testes e o console, `main.js` publica os mesmos nomes no `window` (como getter/setter nos mutáveis), então nada mudou na forma de usá-los por fora.
- Verificação estática: nenhuma referência sem origem em nenhum módulo; teste de carregamento sem erros; suíte completa verde.

### Removed

- Abrir o `index.html` direto do disco (`file://`) deixa de funcionar, porque o navegador bloqueia módulos nesse modo. Para rodar localmente, sirva a pasta (ex.: `python -m http.server`) e abra `/app`. A hospedagem na Vercel não muda.


## [1.12.2] - 2026-10-30 21:00

### Changed

#### Navegação

- O Resumo passa a ser a página inicial e fica em `/app` (deixa de existir `/app/resumo`; esse endereço, `/` e qualquer `/app/xyz` redirecionam para `/app`). Tarefas, notas, calendário, projetos e configurações seguem em `/app/<tela>`.
- Removida a lógica de abrir na última tela usada.


## [1.12.1] - 2026-10-30 20:30

### Changed

#### Código

- `renderTaskPanel` (838 linhas numa função só) dividida em `taskPanelHtml` (monta o HTML) e oito funções `bindTp*` (menu ⋮, cabeçalho, espaço/agendas/notas, descrição/anexos, datas, prioridade/etiquetas, recorrência/subtarefas, comentários), em cinco arquivos `17`–`21-painel-lateral-*.js`. A ordem de ligação dos eventos é a mesma de antes; sem mudança de comportamento.


## [1.12.0] - 2026-10-30 19:30

### Added

#### Navegação

- A aplicação passa a viver em `/app`, com um endereço por tela: `/app/resumo`, `/app/tarefas`, `/app/notas`, `/app/calendario`, `/app/projetos`, `/app/configuracoes`. O endereço acompanha a tela, o botão voltar/avançar do navegador funciona e recarregar mantém a tela. O título da aba mostra a tela.
- Em `/` ou `/app` abre a última tela usada (Tarefas na primeira vez); o Resumo deixa de ser a tela inicial.
- Aberto como arquivo (sem servidor) ou hospedado fora da raiz, usa `#/tarefas` no lugar do caminho.
- `vercel.json` com os redirecionamentos de `/app` e `/app/*` para o `index.html`; os arquivos são buscados a partir da raiz do site (`<base href="/">` quando servido por http/https).


## [1.11.2] - 2026-10-30 18:30

### Fixed

#### Tarefas

- Subtarefa: desmarcar não manda mais a subtarefa para o fim da lista. Ela volta ao lugar em que estava antes de ser concluída (a posição fica guardada na própria tarefa, então vale também depois de recarregar e entre dispositivos); sem posição guardada, ela permanece onde está.

### Changed

#### Código

- Arquivos grandes divididos por área (de 26 para 45 arquivos em `assets/js/`): calendário (vistas e eventos), notas, perfil e configurações, portais de tarefa, painel lateral, projetos, login e busca/notificações. Conteúdo idêntico ao original, validado por teste de carregamento sem erros.


## [1.11.1] - 2026-10-30 17:30

### Changed

#### Código

- `index.html` deixou de ser um arquivo único de ~12 mil linhas: o CSS foi para `assets/css/app.css` e o JavaScript foi dividido em `assets/js/NN-secao.js` (26 arquivos, um por seção, carregados em ordem), sem mudança de comportamento. O conteúdo extraído é idêntico ao original.
- A versão do sistema passou para `assets/js/00-versao.js`; a checagem de atualização lê esse arquivo e, ao atualizar, recarrega também o CSS e os scripts.


## [1.11.0] - 2026-10-30 17:00

### Added

#### Conta

- Cadastro próprio na tela de entrada (aba "Criar conta"): nome, e-mail, senha com indicador de força e aceite dos termos.
- Confirmação do e-mail por código de 6 dígitos, com campos que avançam sozinhos, suporte a colar o código e reenvio com espera de 60 s.
- Quem tenta entrar com e-mail ainda não confirmado é levado direto à tela do código.

### Changed

- Acesso liberado a qualquer conta confirmada (a lista fixa de e-mails permitidos foi removida).

### Fixed

- Cache local agora pertence a uma conta: ao entrar com outra conta no mesmo navegador, os dados da anterior não são herdados nem enviados à nuvem; ao sair, o cache é limpo.


## [1.10.206] - 2026-10-30 16:30

### Changed

#### Calendário

- Raia cinza do fim de semana (Mês e Semana) mais escura, para destacar melhor sábado e domingo.


## [1.10.205] - 2026-10-30 16:00

### Fixed

#### Calendário

- Semana: a barra de rolagem da grade de horas deslocava as colunas em relação ao cabeçalho dos dias e à faixa de dia todo (até 8px no último dia); a largura da barra agora é compensada.
- Raia cinza do fim de semana mais suave.


## [1.10.204] - 2026-10-30 15:30

### Fixed

#### Calendário

- Semana: a faixa de compromissos de dia todo passa a mostrar a raia cinza no sábado e no domingo (uma regra antiga a deixava sem cor).


## [1.10.203] - 2026-10-30 15:00

### Changed

#### Calendário

- Feriados deixam de ser vermelhos: raia azul clarinha com pílula e bandeira no Mês e na Semana (pílula na faixa de dia todo). Sábado e domingo ganham raia cinza suave.
- Novo botão Camadas no topo do calendário para ligar/desligar feriados nacionais e facultativos (Carnaval, Corpus Christi).


## [1.10.202] - 2026-10-30 14:00

### Added

#### Calendário

- Feriados nacionais do Brasil (fixos, Sexta-feira Santa, Carnaval e Corpus Christi, calculados pela Páscoa) no Mês, Semana e Dia. Liga e desliga em Configurações > Personalização > Calendário.


## [1.10.201] - 2026-10-30 13:00

### Changed

#### Projetos

- Cadastro do projeto: ícone grande na cor do projeto na frente do campo de nome; cor e ícone escolhidos por dois botões redondos ao lado do nome, que abrem a paleta e a grade de ícones. A lista de ícones não ocupa mais a tela.


## [1.10.200] - 2026-10-30 12:00

### Changed

#### Projetos

- Lista de projetos: ícone num quadrado cheio na cor do projeto, próxima etapa sobre a barra de progresso (na cor do projeto), entrega e situação. A coluna Linha do tempo saiu da lista (continua dentro do projeto).


## [1.10.199] - 2026-10-30 10:00

### Changed

#### Tarefas

- Ao escolher o prazo, o horário é preenchido com 08:00 se estiver vazio.
- Subtarefa concluída vai para a última posição; ao desmarcar, volta para onde estava.
- A descrição da tarefa cresce conforme o texto e pode ser redimensionada manualmente.
- Chip do projeto/etapa na tarefa corta o texto com reticências em vez de estourar a janela.


## [1.10.198] - 2026-10-28 14:30

### Fixed

#### Calendário

- Semana: as agendas lado a lado voltam a mostrar a tag abaixo do horário.


## [1.10.197] - 2026-10-28 14:00

### Fixed

#### Calendário

- Semana: nas agendas lado a lado, o horário desce de linha para aparecer completo, em vez de ficar cortado.


## [1.10.196] - 2026-10-28 13:00

### Fixed

#### Calendário

- Semana: agendas que se cruzam no horário ficam lado a lado, cada uma na sua coluna, em vez de sobrepostas e ilegíveis.


## [1.10.195] - 2026-10-28 12:00

### Changed

#### Calendário

- Agendas (Dia e Semana): o texto destacado ao lado do horário passa a ser a tag, em tom escuro e sem cor, em vez do espaço. Na semana, se não couber ao lado do horário, a tag desce para a linha de baixo.


## [1.10.194] - 2026-10-28 11:00

### Changed

#### Calendário

- Agenda de dia inteiro (modo Dia e Semana): título em cima e, na linha de baixo, relógio com "Dia todo" no lugar do horário, com a categoria ao lado.


## [1.10.193] - 2026-10-28 10:00

### Changed

#### Calendário

- Visual das agendas do modo Dia aplicado à Semana (blocos com horário e barras de dia inteiro) e ao Mês: barra lateral, título preto, linha com relógio/horário e categoria colorida. O texto reduz conforme o espaço do bloco.


## [1.10.192] - 2026-10-28 09:00

### Changed

#### Calendário

- Modo Dia: agenda de dia inteiro em três linhas (Dia todo, título e categoria), sem o rótulo "Dia inteiro" acima. Agendas com horário longas mostram o título inteiro (em várias linhas) e só abreviam quando o bloco é curto.


## [1.10.191] - 2026-10-28 08:00

### Changed

#### Visão geral

- Cartão Agenda mostra as 5 próximas agendas (antes 4) dos próximos 7 dias; agenda de vários dias vira uma linha só, com início e fim, em vez de uma por dia (também na lista "Ver mais").


## [1.10.190] - 2026-10-27 23:30

### Changed

#### Calendário

- Agenda de dia inteiro na semana: agendas de vários dias viram uma barra contínua atravessando os dias (estilo Outlook); título na cor padrão (preto) e com reticências quando não cabe. Corrigida a cor do texto das agendas do mês, que tinha sido alterada por engano na 1.10.189.


## [1.10.189] - 2026-10-27 23:00

### Changed

#### Calendário

- Agenda de dia inteiro (linha do topo da semana e painel do dia) segue o padrão das demais agendas: cartão suave com barra lateral colorida e texto na cor padrão.


## [1.10.188] - 2026-10-27 22:00

### Added

#### Tarefas

- Janela Repetir da tarefa ganhou "Retornar antes" (no dia, 1 semana, 15 dias, 1 mês ou outro prazo): a próxima repetição passa a ter o "Retomar em" antes do vencimento, mantendo o prazo.


## [1.10.187] - 2026-10-27 21:00

### Removed

#### Calendário

- Removido o "Avisar antes" da janela Repetir da agenda (1.10.186); o aviso antecipado será das tarefas.


## [1.10.185] - 2026-10-27 19:00

### Fixed

#### Calendário

- Agenda de vários dias (inclusive a que se repete, como a cada 2 semanas) aparecia só no primeiro dia. Agora aparece em todos os dias do período, em cada repetição.


## [1.10.184] - 2026-10-27 18:00

### Fixed

#### Projetos

- Linha do tempo: o nome do mês não aparece mais cortado (como um "S" solto) quando o mês é visível só em parte.


## [1.10.183] - 2026-10-27 17:00

### Changed

#### Visão geral

- Card Projetos: ícone e cor do projeto dentro do anel de progresso (com a porcentagem no selo), próxima etapa e situação ao lado.


## [1.10.182] - 2026-10-27 16:00

### Changed

#### Projetos

- Topo do projeto no estilo perfil: avatar com anel de progresso, nome, status, botões, números em linha (etapas, tarefas, atrasadas, em 3 dias, entrega) e abas. O Resumo sobe para a altura do topo e a linha do tempo ocupa a coluna logo abaixo; no celular o quadro de Resumo some, pois os números já estão no topo.


## [1.10.181] - 2026-10-27 15:00

### Changed

#### Projetos

- Linha do tempo (modo Ajustar) mais limpa: sem faixas de fins de semana nem linha de semanas, apenas guias discretas no início de cada mês e a linha de hoje; barra da etapa mostra o progresso preenchido em vez de listras.


## [1.10.180] - 2026-10-27 14:00

### Changed

#### Projetos

- Topo do projeto reunido num único bloco branco: ícone, título, descrição, status com progresso e data de entrega, botões e abas.


## [1.10.179] - 2026-10-27 12:00

### Changed

#### Projetos

- Linha do tempo: novo modo Ajustar (padrão) que encolhe o período inteiro do projeto para a largura da tela, sem rolagem lateral; linhas mais compactas e selo de prazo logo após a barra. Zoom Trimestre substituído por Ajustar; Mês, Semana e Dia continuam.


## [1.10.178] - 2026-10-27 10:00

### Added

#### Projetos

- Linha do tempo: zoom (Dia/Semana/Mês/Trimestre), botões ‹ Hoje › para navegar, filtros Todas/Atrasadas/Vencem em breve, cabeçalho em meses e semanas, fins de semana sombreados e coluna de hoje destacada. A coluna de nomes fica fixa ao rolar.

### Changed

- Faixa de prioridade das tarefas na linha do tempo usa as cores de prioridade das tarefas (baixa azul, média verde, alta laranja, crítica vermelha).


## [1.10.177] - 2026-10-26 10:00

### Changed

#### Projetos

- Linha do tempo: barras na cor do projeto (concluída chapada, em andamento listrada, não iniciada em tom claro), faixa de prioridade na lateral da tarefa e selo de prazo no canto direito (laranja: vence hoje ou em até 3 dias; vermelho: atrasada). Tarefas concluídas não mostram alerta.


## [1.10.176] - 2026-10-25 10:00

### Changed

- Busca global: tarefas concluídas ficam ocultas por padrão, com "Mostrar concluídas (n)" no rodapé (aparecem numa seção própria, riscadas). Resultados redesenhados: ícone, título com termo destacado, espaço/projeto embaixo e data à direita.


## [1.10.175] - 2026-10-24 10:00

### Added

- Visão geral: cartão Agenda com hoje e próximos 7 dias, 4 itens visíveis e "Ver mais" abrindo a lista completa por dia.

### Fixed

- Notificações: tarefa que está em Atrasadas/Hoje e também em Retomar aparece uma vez só (com a marca ↻); o contador não soma duplicados.
- PDF do projeto: leva o ícone do projeto no cabeçalho.
- Etapas: início conta a data de criação das tarefas e, sem nenhum prazo, a etapa vai do início até hoje.


## [1.10.174] - 2026-10-21 17:00

### Fixed

#### Projetos

- Linha do tempo: tarefa sem prazo (como as criadas com Enter na própria linha do tempo) mostrava só um pontinho; agora desenha uma barra listrada do início/criação até hoje.


## [1.10.173] - 2026-10-21 16:00

### Fixed

#### Tarefas

- O início da tarefa volta a vir com a data de criação (campo preenchido). Tarefas novas já guardam esse início e a linha do tempo do projeto desenha a barra a partir da criação mesmo sem início definido manualmente; antes só aparecia depois de clicar em "Hoje".


## [1.10.172] - 2026-10-21 15:00

### Fixed

#### Tarefas

- Início da tarefa: o campo vinha preenchido com a data de criação, então escolher essa mesma data (hoje) não disparava a alteração e a linha do tempo seguia "sem início". Agora o campo começa vazio e qualquer data escolhida é salva.


## [1.10.171] - 2026-10-21 14:00

### Changed

#### Retomada

- Tarefa nova já nasce com "Retomar em" = hoje (painel, projetos, linha do tempo e modelos).
- Recorrentes: a próxima ocorrência é criada com retomada na data dela, para aparecer em "Retomar" no dia certo.


## [1.10.170] - 2026-10-21 12:00

### Changed

#### Celular

- Visão geral e Projetos: margens laterais menores, cartões em largura total, indicadores do dia sem caixa interna, lista de projetos com status ao lado do nome e filtros em uma linha rolável.
- Detalhe do projeto: resumo compacto no topo, lista de etapas como aba inicial e botões de ação distribuídos na largura.


## [1.10.169] - 2026-10-22 09:00

### Changed

#### Projetos

- Barra do projeto: voltar em botão redondo, "Nova etapa" e "Nova tarefa" (a principal) e um menu "⋮" com "Editar projeto" e o Relatório (Baixar PDF, Baixar planilha, Ver e imprimir).
- Descrição do projeto em texto corrido, sem caixa de fundo: até 2 linhas com "Ver mais"/"Ver menos"; clicar no texto edita no lugar (Enter salva, Esc cancela) e, vazia, mostra "+ Adicionar uma breve descrição". No celular ocupa a largura toda.


## [1.10.168] - 2026-10-22 08:00

### Changed

#### Projetos

- "Relatório" abre um menu com três opções: **Baixar PDF** (gerado pelo próprio sistema com jsPDF, com cabeçalho, resumo, linha do tempo e uma tabela por etapa; o arquivo é baixado direto, sem impressão), **Baixar planilha (CSV)** e **Ver e imprimir** (a página de antes). As bibliotecas do PDF só são carregadas quando você pede o PDF.


## [1.10.167] - 2026-10-21 23:30

### Changed

#### Projetos

- Cadastro do projeto: a cor virou uma bolinha ao lado de "Ícone" e a paleta só aparece ao clicar nela. Formulário reorganizado: prévia do ícone ao lado do nome, Espaço/Início/Entrega na mesma linha, ícones em grade compacta e descrição curta (sem o aviso sobre etapas).


## [1.10.166] - 2026-10-21 23:00

### Added

#### Projetos

- Botão "Relatório" no projeto aberto: abre uma página com ícone, nome e descrição do projeto, resumo (progresso, etapas, próxima entrega, entrega prevista), linha do tempo (etapas e tarefas com barras e a marca de hoje) e uma tabela por etapa com cada tarefa (status, prioridade, início, prazo e progresso). Nela, "Imprimir / salvar em PDF" e "Baixar planilha (CSV)" (abre no Excel). Sai só com o que está no projeto; nada é enviado para fora.


## [1.10.165] - 2026-10-21 22:00

### Added

#### Projetos

- Ícone e cor do projeto: no cadastro/edição escolhe-se uma das 46 opções de ícone (Lucide, licença ISC, embutidos no arquivo) e uma de 10 cores; aparecem em círculo na lista de projetos e ao lado do nome no projeto aberto. Sem escolha, usa a cor do espaço.
- Descrição breve editável logo abaixo do nome do projeto (salva ao sair do campo).

### Changed

- As tarefas dentro de cada etapa passam a se organizar por data de início (início próprio ou, na falta, o prazo): quem começa antes sobe, quem não tem data vai para o fim. Vale para a linha do tempo e para o resumo da etapa.


## [1.10.164] - 2026-10-21 21:00

### Fixed

#### Mobile

- Painel da tarefa: botão de fechar (no celular não há clique fora), Retomar em e Prazo empilhados (a data não corta mais) e chips de espaço/projeto quebrando linha.
- Calendário: semana cabe na largura (sábado não era cortado) e as linhas do dia não passam mais por cima das horas.
- Notas: título do editor cabe na tela. Agenda: "+ Tag" e a dica não se sobrepõem.
- Projetos: nome do projeto ocupa a linha inteira na lista; na linha do tempo a coluna do nome fica fixa e mais larga ao rolar para o lado.
- Configurações: opções com lista (ex.: dia de início da semana) quebram para uma linha própria em vez de espremer o texto.


## [1.10.163] - 2026-10-21 20:30

### Changed

#### Projetos

- Voltou o campo "+ Nova tarefa" no fim de cada etapa da linha do tempo (nome + Enter cria a tarefa na etapa, sem prazo). Fica só nas etapas: não há campo para criar etapa nem tarefa sem etapa por ali.


## [1.10.162] - 2026-10-21 20:00

### Changed

#### Projetos

- Saiu o campo "+ Nova tarefa" da linha do tempo. Tarefas do projeto passam a ser criadas só pelo botão "+ Tarefa" (topo) ou por "+ Nova tarefa nesta etapa" no resumo da etapa; continuam abrindo o painel na própria tela de Projetos.


## [1.10.161] - 2026-10-21 19:00

### Added

#### Projetos

- Criação rápida no gráfico: ao fim de cada etapa (e do grupo "Sem etapa") há um campo "+ Nova tarefa"; digite o nome e Enter cria a tarefa na etapa, sem prazo, e o foco fica no campo para a próxima.
- As tarefas do projeto (na linha do tempo, no resumo lateral e nos botões "+ Tarefa") agora abrem o painel de edição na própria tela de Projetos, sem ir para Tarefas.


## [1.10.160] - 2026-10-21 18:00

### Changed

#### Projetos

- As datas da etapa deixam de ser digitadas: o fim é o maior prazo das tarefas da etapa e o início é o menor início/prazo, recalculados a cada alteração. O formulário da etapa ficou só com o nome (e as tarefas).
- Por isso saíram a regra "tarefa dentro do período da etapa" e a herança do início da etapa (o período agora nasce das tarefas). O início da tarefa continua opcional e vale o que você definir.


## [1.10.159] - 2026-10-21 17:00

### Changed

#### Tarefas e Projetos

- O chip do projeto no painel da tarefa agora é clicável: abre a lista de etapas do projeto atual (a atual aparece marcada) e, voltando, a lista de projetos, para trocar de etapa ou de projeto sem desvincular antes. O "×" continua desvinculando.
- Linha do tempo do projeto: dá para arrastar uma tarefa para outra etapa (solte sobre a etapa ou sobre uma tarefa dela) ou para o grupo "Sem etapa". A tarefa passa a respeitar as datas da nova etapa.


## [1.10.158] - 2026-10-21 16:00

### Changed

#### Resumo

- O filtro de espaço do Resumo é separado do das demais telas: sempre abre em "Todos os espaços" (também ao recarregar) e escolher um espaço ali não muda o espaço de Tarefas, Notas, Calendário e Projetos, que continuam lembrando o espaço escolhido antes.


## [1.10.157] - 2026-10-21 15:00

### Changed

#### Tarefas

- O texto fixo "Dentro da etapa..." saiu do painel da tarefa. A regra continua valendo (o calendário do campo já bloqueia datas fora do período), mas o aviso só aparece, por poucos segundos, quando alguém digita uma data fora do período da etapa.


## [1.10.156] - 2026-10-21 14:00

### Added

#### Resumo

- Seletor de espaço no Resumo (igual às demais telas): números, listas, projetos e atividades passam a considerar só o espaço escolhido.

#### Projetos

- Clicar numa etapa (linha do tempo ou lista) seleciona a etapa e o resumo à direita mostra o detalhe dela: progresso, tarefas, "+ Nova tarefa nesta etapa" e "Editar etapa". Sem etapa selecionada, o resumo geral continua, agora com "Editar projeto".
- Com um projeto aberto, o botão "+" cria uma etapa.
- O progresso da tarefa, da etapa e do projeto passa a considerar as subtarefas concluídas, na proporção.
- Resumo do projeto um pouco mais largo.

#### Tarefas

- Lista: tarefas de projeto mostram "Projeto > Etapa" antes do nome.
- Tarefa de etapa respeita as datas da etapa: o prazo e o início só aceitam datas dentro dela (com aviso no painel), ao vincular uma tarefa a uma etapa as datas são ajustadas para caber, e ao mudar as datas da etapa as tarefas dela são ajustadas.

#### Notas

- Rodapé do editor com "Salvo automaticamente · N palavras" e texto um pouco maior (opção C).


## [1.10.155] - 2026-10-21 13:00

### Changed

#### Notas

- Ajuste leve no novo padrão, mesma estrutura e recursos: cartões arredondados, nota aberta com destaque suave, caminho "Espaço › Caderno" em pílulas, ações agrupadas numa pílula e barra de formatação suave. A lista de cadernos continua mostrando só o espaço selecionado.

### Fixed

#### Tarefas

- Prazo (entrega): o ano da data não fica mais cortado. Fonte um pouco menor e a hora encostada no relógio.


## [1.10.154] - 2026-10-21 12:00

### Changed

#### Configurações

- Novo visual (mesma estrutura): navegação em cartão com destaque suave na aba ativa e um cartão por assunto em todas as abas (Perfil/Conta, Personalização/Calendário, Espaços, Tags, Templates, Arquivo/Backup, Integrações/Outlook/.ics), com campos em caixas suaves. Em Personalização, as opções viram linhas com ícone, explicação à esquerda e controle à direita.


## [1.10.153] - 2026-10-21 11:00

### Changed

#### Ajuda

- Painel de Ajuda no novo visual: perguntas em cartões arredondados (a aberta ganha cor de destaque), título maior, botão "Enviar comentários" em destaque suave e versão no rodapé. Mesmo conteúdo e comportamento.


## [1.10.152] - 2026-10-21 10:00

### Changed

#### Visual

- Template: janela larga em duas colunas, "A tarefa" (título, espaços, prioridade, horário, repetição, tags) e "O que vem junto" (subtarefas, agendas e descrição); as agendas do template viraram cartões com Dias/Início/Fim rotulados.
- Projeto e etapa: cartão com título grande no topo, campos em caixas suaves e botão de fechar. Projeto novo avisa que as etapas vêm depois.
- Enviar comentários: cartão com "Algo bom/Algo ruim" e a mensagem; a versão e a tela vão junto.
- Mesmos campos e comportamentos de antes.


## [1.10.151] - 2026-10-21 09:00

### Changed

#### Calendário

- Cadastro/edição de agenda no novo visual: título grande no topo com espaço e tags, e duas colunas, "Quando" (início/fim, atalhos de duração 30 min / 1 h / 1 h 30 / 2 h, dia todo, recorrência, tarefa vinculada) e "Quem" (convidados, convite pelo Outlook e descrição). Mesmos campos e comportamentos de antes.
- Com o Outlook conectado, agenda nova já vem com "Enviar convite pelo Outlook" ligado (continua só valendo se houver convidados; dá para desligar).


## [1.10.150] - 2026-10-21 08:00

### Added

#### Tarefas e Projetos

- Início da tarefa, opcional e sem campo novo no formulário: link "+ início" na linha do Prazo abre um painel pequeno (data, Hoje/Amanhã/Segunda e "Voltar a herdar"). Sem valor próprio, a tarefa herda o início da etapa do projeto; fora de projeto vale "ao abrir a tarefa".
- Linha do tempo do projeto: a barra da tarefa vai do início ao prazo (listrada quando herdada da etapa, sólida quando você define o início).


## [1.10.149] - 2026-10-20 22:30

### Changed

#### Tarefas

- Tarefa nova vem sem prazo (antes vinha com a data de hoje e hora 08:00): vale para o painel de nova tarefa, para "+ Tarefa" do projeto e para a tarefa criada a partir de uma etapa. Tarefas criadas por template continuam com a data do template.


## [1.10.148] - 2026-10-20 22:00

### Fixed

#### Sistema

- O aviso de atualização nunca disparava: a verificação procurava a versão com uma expressão que casava com o próprio código dela ("([^") e lia lixo em vez do número. Agora só aceita números (1.10.148). Quem estiver numa versão anterior precisa atualizar a página uma vez; daí em diante o aviso funciona.


## [1.10.147] - 2026-10-20 21:00

### Added

#### Resumo

- Indicadores "Sem prazo" e "Sem data de retomada" na faixa do topo (clicar abre as tarefas na visão por Prazo ou por Retomada).
- Cartão "Tarefas sem data": sem prazo, sem data de retomada e sem nenhuma data, com os primeiros títulos de cada grupo. "Organizar →" abre a primeira tarefa sem nenhuma data para definir a retomada.
- A última linha do Resumo passou a ter três cartões: Tarefas importantes, Tarefas sem data e Atividades recentes. Os contadores respeitam o espaço selecionado.


## [1.10.146] - 2026-10-20 20:30

### Changed

#### Tarefas

- Painel da tarefa: "Retomar em" passou para a esquerda e "Prazo (entrega)" para a direita (só a ordem mudou).


## [1.10.145] - 2026-10-20 20:00

### Changed

#### Topo

- Seletor de espaço movido para antes da barra de busca: busca, ajuda, notificações e conta ficam sempre no mesmo lugar, com ou sem o seletor na tela.

#### Tarefas

- Retomada passa a ser o agrupamento padrão; espaços e a visão "Todos" que já tinham uma escolha continuam com ela, e quem ainda não escolheu abre em Retomada.


## [1.10.144] - 2026-10-20 19:30

### Changed

#### Tarefas

- Retomar em: nova opção "Hoje" na lista (Hoje, Amanhã, 3, 7 e 15 dias, Personalizada).
- Agrupar por Retomada: o grupo "Sem retomada" passou a se chamar "Sem data de retomada".


## [1.10.143] - 2026-10-20 19:00

### Fixed

#### Tarefas

- O agrupamento escolhido (Retomada, Prazo, Prioridade…) não voltava depois de atualizar a página. Agora fica guardado por espaço e também para "Todos", e é reaplicado ao abrir o sistema e ao trocar de espaço.

#### Calendário

- Semana: o número do dia no cabeçalho ficava fora do centro do círculo; corrigido.


## [1.10.142] - 2026-10-20 18:00

### Added

#### Sistema

- Aviso de atualização: o app confere a versão publicada a cada 5 minutos, ao voltar para a aba e ao ganhar foco. Se houver versão mais nova, aparece um aviso obrigatório ("Nova versão disponível"), sem botão de fechar, com "Atualizar agora": salva o que estiver pendente (rascunhos e nuvem) e recarrega já buscando o arquivo novo.

#### Tarefas

- Agrupar por Retomada agora usa a mesma régua do agrupamento por período: Retomada vencida, Retomar hoje, Amanhã, Nessa semana, Próxima semana, Neste mês, Mais tarde e Sem retomada (substitui o antigo "Próximos 7 dias").


## [1.10.141] - 2026-10-20 17:00

### Changed

#### Calendário

- Visão Dia redesenhada: grade por hora com blocos arredondados (agendas sobrepostas ficam lado a lado), linha vermelha do horário atual, clique na grade cria agenda. Painel à direita com resumo do dia, agendas de dia inteiro, tarefas com prazo no dia (e as atrasadas, quando é hoje) e botão "Adicionar neste dia". Título do período: "Segunda, 19 de outubro".

#### Tarefas

- Agrupado por Retomada: a etiqueta âmbar "Retomar hoje" saiu das linhas (o grupo já diz a data); ficam só os selos "Hoje"/"Vencida", como na visão por prazo.
- Menu "⋮" da tarefa: "Gerenciar templates…" agora fica dentro do grupo Template (junto de "Usar template…" e "Salvar como template"), em vez de solto no meio do menu.


## [1.10.140] - 2026-10-20 16:00

### Changed

#### Projetos

- Lista: nova coluna "Linha do tempo" com uma barrinha por etapa (concluída, em andamento, atrasada) e a marca de hoje; a etapa atual passou para a linha do nome.
- Detalhe: as tarefas do projeto aparecem dentro de cada etapa na linha do tempo (a barrinha marca o prazo), com setinha para recolher a etapa; tarefas sem etapa ficam num grupo próprio. Clicar numa tarefa abre a tarefa; clicar na etapa abre a edição da etapa.
- Detalhe: os quatro cartões do topo viraram um painel de resumo à direita (progresso, etapas, entrega prevista, próxima entrega e as próximas tarefas).


## [1.10.139] - 2026-10-20 15:00

### Changed

#### Calendário

- Semana: barra lateral com mini-calendário do mês (a semana exibida fica destacada, dias com agenda têm um ponto, clicar leva à semana do dia) e a lista de Hoje e Amanhã (clicar abre a agenda).
- Semana: cabeçalho com o número do dia em círculo (hoje em azul), blocos de agenda suaves e arredondados e linha vermelha no horário atual.


## [1.10.138] - 2026-10-20 14:00

### Changed

#### Calendário

- Mês redesenhado: grade limpa (linhas finas, sem caixas pesadas), um dia com uma agenda mostra o título e com várias mostra pontos coloridos e a contagem.
- Painel do dia à direita: clicar num dia o seleciona e lista as agendas (horário, participantes, recorrência) e as tarefas com prazo naquele dia, com o botão "Adicionar neste dia". Clicar numa agenda abre a edição; numa tarefa, abre a tarefa.
- Mudança de comportamento: clique simples no dia agora seleciona; dois cliques criam uma agenda direto pela grade.
- Cabeçalho do calendário sem caixa e com botões arredondados (todas as visões).


## [1.10.137] - 2026-10-20 12:00

### Changed

#### Tarefas

- "Retomar em" virou uma lista de opções: Amanhã, 3 dias, 7 dias, 15 dias, Personalizada… (abre o seletor de data) e Remover retomada. Cada opção mostra o dia da semana e a data; o campo mostra a data escolhida e quanto falta.


## [1.10.136] - 2026-10-20 00:00

### Changed

#### Tarefas

- Visual: lista em cartões mais arredondados (tarefa aberta com contorno azul) e painel de edição como cartão flutuante com cantos arredondados. Campos em caixas de fundo suave e rótulos em maiúsculas pequenas.
- Painel: Prazo (entrega) e Retomar em lado a lado; Status e Recorrência lado a lado; Prioridade em botões segmentados; Descrição; Subtarefas; Agenda/Notas; Anexos; Comentários. Os campos, atalhos e o comportamento são os mesmos (só mudou a ordem e a aparência).


## [1.10.135] - 2026-10-20 00:00

### Changed

- Título das páginas reduzido de 32 para 26 px (linha de apoio de 13 px).


## [1.10.134] - 2026-10-19 00:00

### Changed

#### Tipografia

- Troca de Sora/Inter/JetBrains Mono (Google Fonts) por Open Sans variável, a mesma fonte do Finance DOUNO, hospedada em assets/fonts (latin, latin-ext e itálico; licença OFL incluída). Números usam algarismos tabulares. Monoespaçada passa a ser a do sistema. Sem requisições a fontes externas.


## [1.10.133] - 2026-10-19 00:00

### Changed

#### Cabeçalho das páginas

- O cartão com ícone e título saiu. O título (grande, sem caixa) e a linha de apoio (contagens ou data) ficam na própria barra do topo, à esquerda; busca, seletor de espaço, ajuda, sino e conta à direita. A Visão geral abre com "Bom dia/Boa tarde/Boa noite, Nome". No celular o título vai para uma linha própria, com o seletor de espaço ao lado.


## [1.10.132] - 2026-10-19 00:00

### Changed

#### Visão geral

- Resumo redesenhado em cartões: destaque "Hoje" (tarefas para hoje, retomadas, atrasadas, projetos em atraso, mini gráfico de conclusões e 3 indicadores), Próximos prazos (7 dias), um cartão por espaço (clicar abre as tarefas do espaço) e Projetos, Retomar hoje e Agenda de hoje; mantém Tarefas importantes e Atividades recentes.

#### Modo escuro

- Nova paleta azul-petróleo (fundo profundo com brilho azul, superfícies azuladas, destaque azul-claro) no conteúdo e no menu lateral, para as duas partes ficarem iguais.


## [1.10.131] - 2026-10-19 00:00

### Added

#### Tarefas

- "Retomar em": segunda data da tarefa (followUpDate), para voltar a olhar sem ser o prazo. Definida no painel ("↻ Definir data para retomar") com atalhos Amanhã / Em 3 dias / Em 1 semana / Sem retomada; etiqueta laranja na lista ("Retomar hoje", "Retomar 21/10", vermelha se vencida).
- Agrupar por agora tem Prazo (antigo Período) e Retomada (Retomada vencida, Retomar hoje, Amanhã, Próximos 7 dias, Mais adiante, Sem retomada).
- O sino lista "Retomar hoje" (retomadas de hoje ou vencidas, do espaço selecionado) e conta no número. Retomar não gera atraso nem entra na previsão de projetos.


## [1.10.130] - 2026-10-19 00:00

### Changed

#### Tarefas / Projetos

- O seletor fixo de Projeto/Etapa saiu do painel da tarefa. Agora: menu ⋮ → "Vincular a um projeto…" (escolhe projeto e depois etapa), "Desvincular do projeto"; tarefas de projeto mostram uma etiqueta pequena (projeto · etapa, com ×) na linha do espaço.
- Página do projeto: botão "+ Tarefa" cria a tarefa já ligada ao projeto (a criação dentro de uma etapa já existia).


## [1.10.129] - 2026-10-19 00:00

### Changed

#### Tarefas

- Ao trocar de aba ou minimizar, o comentário em digitação deixou de ser enviado automaticamente: continua como rascunho. Os rascunhos agora também ficam em sessionStorage e sobrevivem a recarregar a página (na mesma aba).


## [1.10.128] - 2026-10-15 00:00

### Fixed

#### Tarefas

- Alterar qualquer campo da tarefa enquanto um comentário estava sendo escrito apagava o texto (o painel era redesenhado). O texto agora é guardado como rascunho por tarefa e restaurado; também sobrevive a trocar de tarefa e voltar.

### Added

- Fechar a tarefa (X, Esc ou clique fora) com um comentário não enviado abre um aviso com Enviar e fechar, Descartar ou Voltar.


## [1.10.127] - 2026-10-15 00:00

### Changed

#### Pesquisa

- Resultados da barra de busca redesenhados: sem o quadrado de ícone; abas Tudo/Tarefas/Notas/Agenda com contagem; selo de tipo pequeno; termo destacado; segunda linha com o contexto (espaço, projeto, status, data ou caderno). Notas mostram o trecho do texto quando o termo está no corpo.
- Teclado: ↑ ↓ navegam, Enter abre, Esc fecha. Até 8 resultados por tipo.


## [1.10.126] - 2026-10-15 00:00

### Fixed

#### Calendário

- Ao editar uma agenda, as tags que ela já tinha não saíam ao clicar (o clique só funcionava nas tags recém-adicionadas). Agora todas saem com um clique.
- A edição da agenda passou a usar um rascunho: mudar tags ou campos e fechar sem salvar não altera mais a agenda; ao salvar, as tags novas atualizam as cores e etiquetas no calendário e as categorias no Outlook.

### Changed

#### Templates

- No editor do template, a lista de tags mostra só as dos espaços escolhidos (mais as gerais) e se atualiza ao marcar/desmarcar espaços; tags que deixam de estar disponíveis saem da seleção.


## [1.10.125] - 2026-10-13 00:00

### Changed

#### Tarefas

- Edição da tarefa: o campo Espaço mostra "Espaço  ● nome" e as tags na mesma linha; clicar no nome do espaço abre a troca (o ícone de pasta saiu).
- Agendas ligadas à tarefa que já passaram (data final anterior a hoje; recorrentes só quando a repetição terminou) ficam ocultas, com o botão "Mostrar N anteriores". Nada é excluído.


## [1.10.124] - 2026-10-13 00:00

### Changed

#### Tarefas

- Painel da tarefa: os ícones de duplicar e excluir deram lugar a um menu "⋮" (vertical) com Template (Usar template…, Salvar como template, Gerenciar templates…), Duplicar, Mover de espaço e Excluir tarefa. Numa tarefa nova só aparecem as opções de template. O seletor "Começar de um template" do topo foi removido.


## [1.10.123] - 2026-10-13 00:00

### Changed

#### Templates

- Templates passam a ser ligados a um ou mais espaços (padrão: o espaço atual) e só aparecem nos espaços escolhidos, no botão Template e no painel de Nova tarefa. Com "Todos" selecionado no topo, aparecem todos. Templates antigos sem espaço continuam valendo para todos até serem editados.


## [1.10.122] - 2026-10-13 00:00

### Changed

#### Projetos

- A lista de projetos virou uma tabela (uma linha por projeto): progresso, etapa atual, entrega e status, com filtros Todos, Em andamento, Atrasados e Concluídos. No celular a linha vira compacta.


## [1.10.121] - 2026-10-13 00:00

### Added

#### Projetos

- Nova página Projetos (menu lateral): lista de projetos por espaço, com progresso, etapas e entrega; detalhe com indicadores e linha do tempo (Gantt) com barras por etapa, % de conclusão, status (concluída, em andamento, atrasada, não iniciada) e linha de "Hoje"; aba Lista.
- Etapas com início e fim; % calculado pelas tarefas concluídas da etapa. Dá para criar tarefas direto na etapa.
- Tarefas: campo Projeto/Etapa no painel, etiqueta do projeto na linha e filtro (todas, pessoais, de projetos ou um projeto). Projetos sincronizam entre sessões.


## [1.10.120] - 2026-10-13 00:00

### Added

#### Tarefas

- Painel de Nova tarefa: seletor "Começar de um template" no topo; ao escolher, a tarefa é criada já preenchida (subtarefas e agendas incluídas).


## [1.10.119] - 2026-10-13 00:00

### Added

#### Tarefas

- Templates de tarefa: nome, título, descrição, prioridade, espaço, horário, repetição, tags, subtarefas e agendas (com dias em relação ao prazo). Gerenciados em Configurações → Templates; aplicados pelo botão "Template" na lista de Tarefas; "Salvar como template" no menu de cada tarefa. Sincronizam entre sessões.

#### Ajuda

- Botão "Enviar comentários" na Ajuda (?): escolha 👍 Algo bom ou 👎 Algo ruim, escreva e envie. Chega por e-mail (função send-feedback, que exige login) com versão, tela e navegador.


## [1.10.118] - 2026-10-13 00:00

### Changed

#### Calendário

- A visão da semana sempre abre a partir das 7h (antes abria 2 horas antes da hora atual, o que variava durante o dia).


## [1.10.117] - 2026-10-13 00:00

### Fixed

#### Sincronização

- Com o sistema aberto em dois navegadores, salvar numa aba podia desfazer o que a outra tinha alterado (tarefas voltavam ao status anterior), porque cada escrita sobrescrevia o estado inteiro. Agora cada aba lembra qual versão da nuvem leu; ao salvar, se a nuvem mudou, os dois lados são mesclados item a item (tarefas, notas, agendas, cadernos, tags e espaços) e a gravação só vale se ninguém gravou no meio.
- Regras da mesclagem: o que só uma aba mudou vale; mudança nas duas no mesmo item vale a mais recente; item novo em outra aba entra; item excluído aqui continua excluído.
- A aba sem foco confere a nuvem a cada 45 segundos, além de ao voltar para ela.


## [1.10.116] - 2026-10-07 00:00

### Changed

#### Páginas

- No computador, o seletor de espaço foi para a barra do topo, à esquerda do botão de ajuda (?), com o mesmo estilo dos outros botões da barra. No celular continua à direita do cartão do título (a barra do topo não comporta). Troca de lugar sozinho ao redimensionar a janela. O botão mostra o rótulo "Espaço", a bolinha na cor do espaço e o nome ("Todos" quando nenhum está filtrado), com a mesma altura dos outros botões.


## [1.10.114] - 2026-10-07 00:00

### Changed

#### Páginas

- O seletor de espaço (Tarefas, Notas, Calendário) saiu de cima do título e foi para a direita do cartão do título, na mesma linha, igual ao celular. A lista de espaços abre alinhada à direita.


## [1.10.113] - 2026-10-07 00:00

### Added

#### Calendário

- Campo "Para" da agenda guarda o histórico de e-mails usados (até 100, mais recentes primeiro, sincronizado com o resto dos dados). Ao digitar, sugere os e-mails que combinam; cada sugestão tem um "×" no fim da linha para excluir aquele e-mail do histórico.

#### Tarefas

- Anexos da tarefa ganharam o botão de baixar o arquivo, ao lado do remover.


## [1.10.112] - 2026-10-07 00:00

### Changed

#### Tarefas

- Dentro de cada grupo, a lista agora segue a ordem de horário (da menor para a maior) no mesmo dia; tarefas sem hora vão por último. A ordem anterior só olhava a data e podia embaralhar tarefas do mesmo dia.


## [1.10.111] - 2026-10-07 00:00

### Added

#### Calendário / Outlook

- Campo "Para" na agenda (e-mails separados por vírgula, validados) e interruptor "Enviar convite pelo Outlook". Com ele ligado, ao salvar o Outlook envia o convite aos convidados e avisa sobre mudanças e cancelamento. Sem o interruptor, nada é enviado.
- Categorias no Outlook agora seguem as tags da agenda (uma categoria por tag). Sem tag, usa o nome do espaço.

### Changed

#### E-mail diário

- Novo visual, claro: bloco com o dia em destaque, resumo em etiquetas (atrasadas, tarefas, compromissos em 7 dias) e um cartão por espaço, com tarefas em caixas e agenda em linhas por dia.


## [1.10.110] - 2026-10-07 00:00

### Fixed

#### Calendário

- Agendas recorrentes (dia, semana, mês, ano) não apareciam além da data de início. Agora as ocorrências são calculadas e aparecem no calendário (dia, semana e mês), na Visão geral e nas notificações, respeitando o intervalo e o "Até". Mês mais curto cai no último dia (ex.: dia 31 → 28).
- Ao mudar o "A partir de" de uma agenda, o início da agenda acompanha.
- Outlook: a recorrência da agenda agora é enviada ao Outlook (diária, semanal, mensal, anual, com data final).

### Changed

#### Notificações

- O sino mostra só as tarefas atrasadas, as de hoje e a agenda do espaço selecionado (antes as tarefas vinham de todos os espaços).

#### E-mail diário

- Novo layout: cabeçalho com a identidade do DOUNO Tasks e cores azuis; um cartão por espaço, com Tarefas (atrasadas e de hoje) à esquerda e a agenda dos próximos 7 dias à direita (empilha no celular). Agendas recorrentes entram no resumo.
- Logo servida em /assets/douno-tasks-logo.png.


## [1.10.109] - 2026-10-06 00:00

### Changed

#### Novidades

- O painel acumula as novidades que o usuário ainda não viu: a mais recente em destaque (ícone, título e texto) e, abaixo, a seção "Também desde sua última visita", em fonte menor e cinza, com texto limitado a 2 linhas e rolagem interna quando houver muitas.
- Quem não tem nada novo, ou nunca abriu o sistema, vê só a mais recente (também ao abrir pelo menu). A lista pendente fica guardada enquanto o modal está aberto, então não some ao ir ao histórico e voltar.


## [1.10.108] - 2026-10-06 00:00

### Added

#### Novidades

- Link "Ver histórico completo" no painel de Novidades: lista todas as versões anteriores (mais recente primeiro), com botão Voltar. Abrir o histórico não altera o que já foi visto.


## [1.10.107] - 2026-10-06 00:00

### Changed

#### Celular

- Cabeçalho das páginas (Tarefas, Notas, Calendário): ícone e título à esquerda, contagem resumida embaixo e o seletor de espaço como botão curto ("Todos") à direita, numa linha só.
- Notas: a nota ocupa a largura toda. Um botão no topo mostra o caderno e a nota atuais e abre uma gaveta de cadernos (linhas maiores, fecha ao escolher a nota, ao tocar fora ou no X). O botão de expandir ativa o modo foco, que esconde o cabeçalho.
- Título da nota não é mais cortado: os botões de ação ficam acima dele.


## [1.10.106] - 2026-10-06 00:00

### Fixed

#### Calendário

- Modo Dia: tag e categoria longas, ou títulos com palavras compridas (links), empurravam o conteúdo para fora do quadro. Agora o texto quebra, e tag/categoria são cortadas com reticências.
- Celular: horário e categoria na primeira linha, título na linha toda e tag embaixo.



## [1.10.105] - 2026-10-06 00:00

### Changed

#### Tarefas

- Removido o número da tarefa (0001, 0002...) da lista, do painel, do dashboard, dos seletores de vínculo e dos rótulos. O número continua existindo internamente e a busca de vínculo ainda encontra por ele.
- Celular: o nome da tarefa ocupa a linha toda (até 2 linhas) e status, data, subtarefas e tag ficam numa linha menor embaixo, com fonte reduzida. Saem da linha o ícone de recorrência, o contador de comentários, as etiquetas Hoje/Vencida e o ícone do calendário. No desktop os ícones e alertas continuam.



## [1.10.104] - 2026-10-06 00:00

### Changed

#### Geral

- Fundo das telas com um degradê azul no topo (token `--bg-glow`, claro e escuro), que some até o fundo liso. A barra do topo passou a ser transparente pra o degradê passar por trás. O degradê fica fixo atrás da tela, e o conteúdo rola por cima.



## [1.10.103] - 2026-10-06 00:00

### Changed

#### Geral

- Cor da marca trocada de verde para azul, mantendo o tom: logo ("Tasks"), botão "+", botões e campos dos formulários, itens selecionados nos menus (cadernos, configurações, espaços), barra de progresso das subtarefas, gráficos e tela de login. Ficaram como estavam: cores de prioridade, tags e espaços, e o verde de estado (tarefa concluída, status da tarefa e indicador de sincronizado), que passou a usar tokens próprios (`--ok`).

#### Novidades

- O painel agora mostra só a última novidade, num card único e mais limpo, com botão "Entendi".

### Fixed

#### Novidades

- O painel abria por cima da tela de login. Agora só abre depois que o app está liberado.



## [1.10.102] - 2026-10-05 00:00

### Added

#### Geral

- Painel de Novidades: abre sozinho uma vez a cada versão com mudanças (marcando o que é novo desde a última vez que foi visto) e fica sempre acessível em Novidades, no menu da conta, ou em Sobre → Ver novidades. O item do menu mostra uma bolinha enquanto houver novidade não vista. O conteúdo é uma lista curada em `WHATS_NEW` no `index.html`, escrita em linguagem de usuário, e deve ganhar uma entrada a cada versão que muda algo visível.



## [1.10.101] - 2026-10-05 00:00

### Changed

#### Infraestrutura

- O DOUNO Tasks passou a usar um projeto Supabase dedicado (separado do Dolfin): login, dados, link de calendário, resumo diário e integração com o Outlook. A lista de e-mails permitidos agora tem só a conta nova. Os dados do projeto antigo precisam ser importados pelo backup (Configurações → Arquivo → Importar backup) e o Outlook precisa ser reconectado uma vez.



## [1.10.100] - 2026-10-05 00:00

### Added

#### Configurações → Arquivo

- Com a conta na nuvem conectada, a aba Arquivo agora mostra "Baixar backup" e "Importar backup". O "Salvar como..." usado antes ligava o autosave a um arquivo local no lugar da nuvem até a próxima recarga, então não servia como backup nesse modo. Importar pede confirmação e grava o conteúdo na conta.

### Added

#### Infraestrutura

- Pasta `supabase/` com o SQL das tabelas, o código das duas funções (link de calendário e resumo diário) e o agendamento, pra montar o projeto Supabase dedicado do DOUNO Tasks. As funções leem os segredos do ambiente, sem valor fixo no código.



## [1.10.099] - 2026-10-02 00:00

### Fixed

#### Nuvem

- Corrige perda de edições ao entrar numa tela e começar a editar rápido demais: ao trocar de tela, o app busca a versão mais recente da nuvem antes de deixar editar (pra não sobrescrever o que foi mudado em outro dispositivo) — mas essa busca é assíncrona, e se a edição começasse antes dela terminar, quando a busca concluía ela sobrescrevia o `state` inteiro, apagando a edição em andamento. Agora, se o usuário começou a editar algo enquanto a busca ainda estava em andamento, o resultado da busca é descartado em vez de aplicado.



## [1.10.098] - 2026-10-01 00:00

### Changed

#### Tarefas

- Anexos: o ícone de anexar ficava empurrado pro canto direito (`justify-content:space-between`), longe do rótulo "Anexos" — deixava difícil de notar. Agora fica logo ao lado do texto, os dois à esquerda.



## [1.10.097] - 2026-10-01 00:00

### Changed

#### Modo escuro

- Paleta escurecida: fundo quase preto (antes era um azul-acinzentado), cards com mais contraste e definição — baseado numa referência visual trazida pelo usuário. Sidebar e conteúdo continuam com a mesma paleta (unificados).



## [1.10.096] - 2026-10-01 00:00

### Fixed

#### Integrações → Outlook

- "Conectar Outlook" falhava na hora (antes de abrir a tela da Microsoft) se a aba estivesse aberta há mais de ~1h: o token usado pra chamar nossa própria API vinha de uma variável capturada só no login, que nunca era atualizada — enquanto isso, o SDK do Supabase renova o token sozinho em segundo plano. Agora busca a sessão atual a cada chamada, em vez do valor antigo.



## [1.10.095] - 2026-10-01 00:00

### Added

#### Tarefas

- Anexos: agora dá pra anexar arquivos (qualquer tipo, não só imagem) direto na tarefa, igual já existia nas Notas. Imagens mostram miniatura; outros arquivos (PDF, planilha, etc.) mostram um ícone genérico — clicar abre o arquivo numa aba nova. Limite de 4 MB por arquivo, já que fica guardado junto com o resto dos dados (sem servidor de arquivo próprio).

### Fixed

#### Automação

- Corrigido o agendamento do resumo diário por e-mail, que não disparava — o SQL do `cron.schedule` usava `extensions.net.http_post` (erro de minha parte), quando a função correta é `net.http_post`.



## [1.10.094] - 2026-10-01 00:00

### Changed

#### Integrações → Outlook

- Reescrita a integração com o Outlook: o token de acesso deixou de ficar só no navegador (MSAL.js) e passou a ser gerenciado do lado do servidor, em funções na Vercel (`/api/outlook/*`), guardado no Supabase (tabela nova `outlook_tokens`, sem acesso de cliente). Resolve dois problemas: a sessão não depende mais de qual domínio você está usando (antes, cada domínio tinha seu próprio login salvo, parecendo "desconectar toda hora" ao trocar de endereço), e a renovação do token agora é automática via refresh token no servidor, sem popup. O app de Azure precisou virar "confidencial" (com client secret) em vez de público.



## [1.10.093] - 2026-10-01 00:00

### Changed

#### Integrações

- Redirect URI do login com o Outlook deixou de ser fixo (`tasks.douno.com.br`) e passou a usar a origem atual da página — permite o login funcionar tanto no domínio próprio quanto no espelho publicado na Vercel, desde que cada endereço esteja cadastrado como Redirect URI no Azure.



## [1.10.092] - 2026-09-30 00:00

### Changed

#### Integrações

- Endereço de retorno do login com o Outlook trocado do domínio do GitHub Pages para o domínio próprio `https://tasks.douno.com.br/`, agora com SSL ativo.



## [1.10.091] - 2026-09-30 00:00

### Fixed

#### Notas

- Editor: selecionar várias linhas com Título 3 (ou 1/2) aplicado e clicar em "Limpar formatação" não fazia nada. O navegador funde uma seleção multi-linha formatada como título num único bloco `<h3>` com quebras de linha internas, e o `removeFormat` nativo não desfaz títulos — só formatação de texto (negrito/itálico/sublinhado). Corrigido tratando esse caso separadamente.

### Changed

#### Geral

- Renomeado "Taskin" para "DOUNO Tasks" em todo o sistema (título da aba, textos de configurações, nome sugerido do arquivo de dados — `douno-tasks.json` — e nos metadados dos convites de calendário exportados).

#### Configurações → Perfil

- Acesso à nuvem restrito a uma lista de e-mails permitidos, já que o projeto de autenticação é compartilhado com outro app (Dolfin). Uma conta válida nesse projeto mas fora da lista agora é bloqueada no login com um aviso, mesmo já tendo sessão salva no navegador. Os dados de cada conta já eram isolados por política de RLS no banco — essa mudança impede o uso do sistema em si, não só a leitura de dados de terceiros.

#### Integrações (e-mail e calendário)

- Remetente do resumo diário trocado para `tasks@douno.com.br` (domínio próprio).



## [1.10.090] - 2026-09-30 00:00

### Fixed

#### Configurações → Integrações

- Conexão com o Outlook falhava com erro "redirect_uri is not valid": o endereço de retorno usado no login era calculado a partir da URL atual da página (`window.location`), que podia não bater exatamente com o cadastrado no Azure (ex: abrir como `/Taskin/index.html` em vez de `/Taskin/`). Agora o endereço é fixo no código, igual ao cadastrado no Azure.



## [1.10.089] - 2026-09-30 00:00

### Added

#### Configurações → Integrações

- Nova conexão com o Outlook via login Microsoft (Graph API): agendas criadas ou editadas no Taskin agora podem virar eventos de verdade no Outlook — editáveis, com categoria, e que dá pra encaminhar. Diferente do link de assinatura (que é somente leitura e não permite isso no Outlook). Botão "Conectar Outlook" na aba Integrações; funciona só na direção Taskin → Outlook.



## [1.10.088] - 2026-09-30 00:00

### Added

#### Topbar

- O sino de notificações, que antes era só um ícone sem função, agora abre um painel com tarefas atrasadas, tarefas de hoje e agenda de hoje, com uma bolinha de contagem. Clicar num item leva direto pra ele.



## [1.10.087] - 2026-09-30 00:00

### Changed

#### Configurações

- Perfil: o campo de e-mail deixou de ser um texto livre desconectado da conta e passou a exibir o e-mail real de login, com opção de trocar (envia confirmação por e-mail). Adicionada opção de alterar a senha direto na tela, sem precisar do fluxo de "esqueci minha senha". Ambas exigem conta na nuvem conectada.



## [1.10.086] - 2026-09-30 00:00

### Added

#### Configurações

- Nova aba "Integrações": gera um link de assinatura (`.ics` via Supabase Edge Function) para trazer as agendas do Taskin para outros calendários, como o Outlook.com ou o Google Agenda, sem precisar de login OAuth. É só colar o link em "Assinar da web" no calendário externo. Funciona só na direção Taskin → calendário externo (o que for criado direto no calendário externo não volta pro Taskin), e a sincronização depende do intervalo de atualização que cada serviço usa pra calendários assinados por link (não é instantâneo). Disponível apenas com a conta na nuvem conectada, já que o link depende dos dados estarem no servidor. Inclui botão para gerar um novo link e invalidar o anterior.



## [1.10.085] - 2026-09-30 00:00

### Fixed

#### Tarefas

- Recorrência desalinhava quando o prazo era editado antes de concluir a tarefa. Exemplo relatado: tarefa criada no dia 1 com recorrência semanal, reagendada pro dia 4 e concluída ali — a próxima ocorrência saía no dia 11 (dia 4 + 7) em vez de dia 8 (dia 1 + 7). A causa: o cálculo da próxima data usava o prazo atual da tarefa como base, que pode ser editado livremente pelo usuário pra planejar quando fazer aquela ocorrência específica. Agora usa sempre o campo "A partir de" (`recorrência` → data de início), que só muda se o usuário mexer nele de propósito — o prazo continua editável sem afetar a cadência. Esse campo já existia no popover de recorrência; só não era consultado no momento de gerar a próxima tarefa.



## [1.10.084] - 2026-09-29 00:00

### Changed

#### Modo escuro

- Paleta do modo escuro unificada com a do menu lateral (que é sempre escuro, com cores fixas): o verde de destaque e os tons neutros de fundo do conteúdo agora são exatamente os mesmos do menu. Antes, o conteúdo usava um verde mais apagado e um cinza neutro, diferentes do verde vivo e do cinza azulado do menu — a diferença só aparecia no modo escuro (no claro o menu contrasta de propósito) e dava a impressão de duas telas coladas. Opção 2 dos mockups apresentados, escolhida pelo usuário.



## [1.10.083] - 2026-09-29 00:00

### Changed

#### Configurações

- Redesenhada a navegação da tela: as abas horizontais (Perfil, Personalização, Espaços, Tags, Arquivo) viraram uma lista lateral com ícones, à esquerda do conteúdo — mesmo padrão de configurações do macOS/Linear. Em telas estreitas (mobile), a lista vira uma fileira de pílulas que quebra linha em vez de ficar comprimida.



## [1.10.082] - 2026-09-29 00:00

### Fixed

#### Sincronização com a nuvem

- **Correção importante**: uma escrita na nuvem que falhasse (rede instável, aparelho hibernando no meio do envio, erro do Supabase) era tratada como se tivesse dado certo — o app zerava a marca de "alterações pendentes" mesmo sem ter salvo nada. Com essa marca mentindo, ao voltar o foco pra janela (ex. "depois de um tempo que eu volto na tela") o app buscava o estado antigo do servidor e sobrescrevia silenciosamente a edição que nunca chegou a ser salva — comentários, mudança de status etc. pareciam simplesmente sumir. Agora, se a escrita falhar, o app mantém a marca de pendente (bloqueando essa busca), tenta salvar de novo automaticamente, e mostra um aviso visível ("Falha ao salvar") na barra superior, clicável para tentar na hora. Essa correção é na camada compartilhada de salvamento — vale para Tarefas, Notas e Calendário igualmente, e para qualquer tela nova que vier a usar o mesmo mecanismo.
- Um comentário digitado no painel de tarefa mas não enviado (sem clicar em "Adicionar") também podia se perder se a aba fosse escondida ou fechada nesse meio tempo. Agora é salvo automaticamente nesses momentos, do mesmo jeito que já acontecia com notas.

#### Menu lateral

- Depois de atualizar a página (ou voltar de uma sessão restaurada), o item destacado no menu podia não bater com a tela realmente carregada — ficava sempre marcando "Visão geral" até o próximo clique, mesmo estando em outra tela. Corrigido: o destaque agora é recalculado a cada atualização de tela.



## [1.10.081] - 2026-09-29 00:00

### Added

#### Busca

- Busca global de verdade: o campo de busca agora aparece em todas as telas (antes só existia em Tarefas e Notas, sumia na Visão geral/Calendário/Configurações) e, ao digitar, mostra um menu com os resultados de tarefas, notas e eventos que combinam com o termo, agrupados por tipo. Clicar num resultado abre o item direto, de qualquer tela. Em Tarefas e Notas, a lista da própria tela continua filtrando ao vivo como já fazia, além do menu de resultados.



## [1.10.080] - 2026-09-29 00:00

### Changed

#### Configurações

- Aplicado o padrão visual das outras telas: o conteúdo de cada aba (Perfil, Personalização, Espaços, Tags, Arquivo) agora fica dentro de um card com sombra, em vez de flutuar direto no fundo da página. O toggle de "Modo escuro" virou uma linha com fundo levemente destacado em vez de uma caixa com borda própria dentro do card.



## [1.10.079] - 2026-09-29 00:00

### Added

#### Mobile

- Suporte real a telas estreitas (celular), no lugar do antigo fallback que só escondia o menu sem dar nenhuma forma de acessá-lo:
  - Menu lateral vira uma gaveta: botão de hambúrguer no topo abre um menu deslizante (com nome dos itens em tamanho legível, não só ícone), com fundo escurecido atrás; fecha ao tocar fora, ao escolher uma tela ou com Esc.
  - Barra de busca, chip de perfil (só o avatar) e o card de título se ajustam à largura da tela.
  - Notas: os dois painéis (Cadernos / nota) empilham em vez de ficar lado a lado espremidos.
  - Calendário: mês inteiro cabe na tela, com os textos dos eventos truncados em vez de quebrar letra por letra.
  - Painel de tarefa e painel de Ajuda passam a ocupar quase a tela toda (like um "modo cheio" mobile) em vez de manter a largura fixa de desktop, que vazava pra fora da tela.

Testado via browser em 375px de largura, nas 5 telas e nos dois temas.



## [1.10.078] - 2026-09-29 00:00

### Changed

#### Notas

- Aumentada a altura dos cards de Cadernos e da nota: a tela reservava 60px de respiro embaixo (herdado do padrão das outras telas, que rolam), mas como o painel de Notas tem altura fixa esse espaço só sobrava vazio. Reduzido para 16px.



## [1.10.077] - 2026-09-29 00:00

### Changed

#### Calendário

- Aplicado o mesmo padrão visual das outras telas: a barra de "Dia/Semana/Mês" + navegação ganhou um card com fundo e sombra (antes ficava solta no fundo da página), e a grade do mês, a grade da semana e as linhas do dia ganharam sombra leve, consistente com os cards elevados do resto do app.



## [1.10.076] - 2026-09-29 00:00

### Fixed

#### Visão geral

- O conteúdo do dashboard (`.dash-wrap`) tinha `max-width:1180px` fixo e centralizado, enquanto o card de título usa a largura toda disponível — em telas largas isso deixava o conteúdo mais estreito que o título, desalinhado. Removido o `max-width`, agora acompanha a mesma largura do card de título.

#### Notas

- Barrinha de rolagem horizontal indesejada no painel "Cadernos": `overflow-y:auto` sozinho faz o navegador tratar o eixo horizontal como `auto` também, e uma sobra de ~3px de conteúdo disparava a barra. Fixado `overflow-x:hidden` explícito.
- Rolagem da nota não funcionava quando o conteúdo era mais alto que a tela: a correção de altura da rodada anterior dependia de `#notesView` virar `display:flex`, mas esse elemento já tem o `display` controlado por JS a cada render (`style.display = 'block'/'none'` para trocar de tela) — um estilo inline sempre vence a regra do CSS, então o `display:flex` nunca chegava a valer. Trocado para `height:100%` nos painéis internos, que não depende do pai ser flex.



## [1.10.075] - 2026-09-29 00:00

### Changed

#### Visão geral

- Dashboard redesenhado: os 5 cards de indicador viraram 4 (removido "Tags mais usadas", que era mais decorativo que útil); o gráfico de rosca de "Tarefas por prioridade" virou barras horizontais; "Indicadores gerais" foi incorporado ao novo card "Progresso" (junto com as barras de prioridade); "Notas recentes" foi removido (redundante com o card de indicador "Notas" e a própria tela de Notas). Ícones dos cards de indicador em quadrado colorido (em vez de círculo) e cards com sombra leve, consistente com o resto do app.

#### Tarefas

- Barra de "Agrupar por / Filtros / Tags / Mostrar concluídas" ganhou um card próprio com fundo e sombra (antes era texto solto direto no fundo da página). Cada tarefa da lista passou a ser um card elevado (com sombra e cantos arredondados), em vez de uma linha plana dentro de uma caixa compartilhada.

#### Notas

- Painel de cadernos e a área da nota (editor ou o "selecione uma nota") viraram dois cards separados, com espaçamento e sombra entre eles, em vez de um painel único dividido por uma borda interna. Aproveitei pra corrigir também a altura do painel: usava um valor fixo (`100vh - 94px`) calibrado pro topo antigo, que ficou defasado depois da reforma do topo e deixava sobrar espaço vazio embaixo — agora usa flexbox e se ajusta sozinho a qualquer altura de topo.



## [1.10.074] - 2026-09-29 00:00

### Fixed

#### Layout

- Removido um recuo extra de 16px entre o menu lateral e o conteúdo das telas (o conteúdo agora começa logo depois do menu).



## [1.10.073] - 2026-09-29 00:00

### Fixed

#### Topo das telas

- Campo de busca estava com o mesmo fundo da página (cinza), quase invisível. Agora tem fundo branco e sombra leve, com destaque de verdade.

### Changed

#### Topo das telas

- Ícones de ajuda/notificações e o chip de perfil ganharam sombra leve, para não ficarem "soltos" no fundo da página.
- Card de título de cada tela ganhou mais presença: ícone da seção à esquerda, selo do espaço reduzido acima do título, e uma linha de estatísticas rápidas específica de cada tela (Tarefas: pendentes/vencidas/concluídas hoje; Notas: total/atualizadas hoje; Calendário: agendas hoje/no total). Visão geral e Configurações continuam só com ícone + título, sem a linha de estatísticas (a Visão geral já tem os cards de indicadores logo abaixo).



## [1.10.072] - 2026-09-28 00:00

### Added

#### Topo das telas

- Botão de ajuda (?) na barra superior, ao lado das notificações: abre um painel flutuante com perguntas e respostas específicas da tela atual (Visão geral, Tarefas, Notas, Calendário, Configurações), com a versão do app no rodapé.

### Changed

#### Topo das telas

- Barra superior reformulada seguindo o novo padrão: sem caixa/borda, mesmo fundo da página, com a busca à esquerda e ajuda/notificações/perfil (agora com o nome, não só o avatar) à direita.
- Título da tela, subtítulo e o seletor de espaço saíram da barra superior e passaram a ficar num card próprio, no topo do conteúdo de cada tela.



## [1.10.071] - 2026-09-28 00:00

### Removed

#### Menu lateral

- Removido o modo expandido do menu e o botão de minimizar/expandir. O menu agora é sempre o compacto (ícone + nome pequeno abaixo), sem alternância.

### Changed

#### Menu lateral

- Mais 2px de largura (90px → 92px).
- Fonte do rótulo "Modo escuro" reduzida para caber sem cortar (os demais itens continuam no tamanho anterior).



## [1.10.070] - 2026-09-28 00:00

### Changed

#### Menu lateral

- Modo reduzido: menu +4px mais largo, mais espaçamento entre o ícone e o nome do item, fonte do nome menor e um pouco menos destacada (branco com opacidade, peso normal em vez de médio).
- Modo reduzido: os botões "Modo escuro" e "Sobre" agora também mostram o nome abaixo do ícone, igual aos demais itens (antes ficavam só com o ícone).
- Fundo do item selecionado mais destacado (verde com mais contraste contra o menu escuro).



## [1.10.069] - 2026-09-28 00:00

### Added

#### Calendário

- Botão "Duplicar" na agenda em edição: cria uma cópia (título com sufixo "(cópia)", sem tarefa vinculada) na mesma data e já reabre o formulário nela editando, para trocar a data direto no campo.

### Fixed

#### Calendário

- Vincular uma tarefa a uma agenda já existente estava sobrescrevendo a data/horário da agenda pelos dados da tarefa. Agora isso só acontece quando a agenda nasce a partir da tarefa (fluxo "criar agenda" nas tarefas); vincular uma tarefa a uma agenda criada direto no calendário mantém a data que já estava lá.

### Changed

#### Sobre (menu)

- Identidade visual atualizada para o padrão Douno Tasks (logo "DOUNO" + "Tasks" em verde, com inversão de cor automática no tema escuro), no lugar do ícone/texto antigos do Taskin.

#### Menu lateral

- Modo reduzido: menu 2px mais largo, ícones um pouco maiores, e cada item passou a mostrar o nome abaixo do ícone (fonte bem pequena, branca, centralizada, truncada com reticências quando necessário).
- Modo reduzido: adicionado o rótulo "Tasks" em verde abaixo do ícone "D".

#### Tela inicial (login)

- Bloco "DOUNO" + "Tasks" movido para o canto esquerdo do painel de marca, mantendo "Tasks" centralizado sob o "DOUNO" (antes o bloco inteiro ficava centralizado no painel).



## [1.10.068] - 2026-09-28 00:00

### Changed

- "Tasks" (menu e login) com peso mais leve: a fonte Sora carregava só nos pesos 400/600/700/800, então `font-weight:500` caía pro 600 (parecia negrito); adicionado o peso 500 ao carregamento da fonte para renderizar como médio de verdade.
- Login: "Tasks" agora centralizado sob o "DOUNO", em vez de alinhado à esquerda.
- Favicon trocado para o ícone "D" oficial da marca Douno, fundo azul-escuro e traço branco (era o ícone antigo do Taskin).



### Changed

#### Tela de login

- Agora usa a identidade Douno Tasks (antes mantinha o logo/marca antiga do Taskin): logo "DOUNO" + "Tasks" no painel escuro, ícone oficial da marca como marca d'água, botão e realces em verde esmeralda, texto "Acesse sua conta do Douno Tasks.".

#### Menu lateral

- Logo "DOUNO" reduzido no modo expandido, com um pequeno espaço de volta entre ele e "Tasks" (tinha ficado colado demais no ajuste anterior).



### Changed

#### Menu lateral

- Logo "DOUNO" e subtítulo "Tasks" mais próximos, com uma linha divisória separando esse bloco dos itens de navegação.
- Botão de expandir/recolher menor e recolorido para combinar com o menu (fundo e borda escuros, ícone verde) em vez do círculo branco anterior.
- Espaçamento adicionado entre o menu e o início do conteúdo da tela.
- Logo da marca recortado (sem a folga transparente do arquivo original) para o espaçamento visual bater com o valor real definido em CSS.

#### Tela de login

- Redesenhada no formato split-screen (referência: tela de acesso do Anora) — painel de marca à esquerda em telas grandes (headline, texto de apoio, selo de segurança dos dados) e formulário centralizado à direita; em telas pequenas, só o formulário aparece, com o logo compacto no topo.
- Campo de senha ganhou botão de mostrar/ocultar.
- Logo e identidade visual do Taskin mantidos como estavam nessa tela (não usa a marca Douno).



### Changed

#### Menu lateral (rebranding Douno)

- Menu lateral redesenhado com a nova identidade Douno: painel flutuante suspenso (cantos arredondados, afastado das bordas, sombra), fundo azul-marinho no lugar do preto/verde anterior, e cor de destaque em verde esmeralda.
- Logo "DOUNO" (arte real da marca, em branco) substituindo o ícone e o texto "Taskin" antigos; "Tasks" como subtítulo do produto logo abaixo, mais próximo do logo.
- Menu reduzido agora mostra o ícone "D" oficial da marca (traço, sem fundo colorido), maior e em branco.
- Botão de expandir/recolher redesenhado como um círculo branco na borda direita do painel.
- Mudança restrita ao menu lateral — nenhuma outra tela do sistema foi alterada.



### Changed

#### Notas

- Removidos os atalhos de markdown ao digitar (`# `, `- `, `**negrito**`...), a pedido — voltou a ser só texto normal digitar esses caracteres no corpo da nota.
- Ícone de fixar na lista de notas do caderno reduzido mais uma vez (de 13px para 11px).

## [1.10.052] - 2026-09-25 00:00

### Added

#### Notas

- Duplicar nota: novo botão no cabeçalho da nota (antes do de fixar).
- Exportar nota como Markdown (.md) ou PDF (abre uma janela de impressão para "Salvar como PDF"), pelo novo botão de exportar no cabeçalho.
- Atalhos de markdown ao digitar no corpo da nota: `# `/`## `/`### ` no início da linha viram título, `- `/`* ` viram lista com marcadores, `1. ` vira lista numerada, e fechar `**texto**`/`*texto*` vira negrito/itálico.

#### Calendário / Tarefas

- Recorrência ganhou um campo opcional "Até" (data fim) — depois dessa data, a tarefa recorrente deixa de gerar a próxima ocorrência ao ser concluída.

### Fixed

#### Notas

- Corrigido: escolher um estilo de título (Normal/Título 1/2/3) no seletor da barra de formatação às vezes não aplicava o formato ao texto selecionado — o valor escolhido podia ser sobrescrito internamente antes de ser usado.

### Changed

#### Notas

- Ícone de fixar reduzido um pouco mais na lista de notas dentro do caderno.

## [1.10.045] - 2026-09-25 00:00

### Changed

#### Sincronização na nuvem

- A busca automática de dados mais recentes da nuvem (adicionada ao voltar o foco na janela) agora também acontece ao trocar de tela (Visão geral/Tarefas/Notas/Calendário/Configurações) dentro da mesma janela — cobre o caso de ficar um tempo na mesma janela navegando entre telas sem nunca trocar de aba/janela. Mesmas travas de segurança de antes: não busca se houver algo sendo digitado ou uma escrita pendente.

## [1.10.044] - 2026-09-25 00:00

### Fixed

#### Sincronização na nuvem

- Bug real corrigido: com o sistema aberto em duas janelas, editar e salvar numa não atualizava os dados carregados na outra — ela continuava com a "foto" antiga do momento em que abriu, e ao editar e salvar algo ali, sua escrita (o dado inteiro) sobrescrevia a mudança feita na primeira janela. Agora, ao voltar para uma janela/aba (ela ganha foco), o sistema busca os dados mais recentes da nuvem antes que você comece a editar ali, desde que não haja nada sendo digitado nem uma escrita pendente — assim a próxima alteração sempre parte do dado mais atual, e a edição feita na outra janela não é mais perdida.

## [1.10.043] - 2026-09-25 00:00

### Fixed

#### Notas

- Bug real corrigido: o corpo da nota só salvava ao perder o foco (clicar fora do campo). Se você digitasse e saísse da tela sem clicar fora antes (trocar de tela, dar refresh), a edição nunca era gravada. Agora o corpo também salva sozinho após 3 segundos sem digitar, igual ao título.

## [1.10.042] - 2026-09-25 00:00

### Fixed

#### Sincronização na nuvem

- Corrigido: editar em duas janelas/dispositivos ao mesmo tempo e atualizar a página podia mostrar dados desatualizados. O salvamento na nuvem tinha um atraso de 250ms (debounce) que um refresh logo em seguida não esperava terminar — a última edição podia nunca chegar a ser gravada. Agora a escrita na nuvem dispara imediatamente a cada alteração, sem atraso artificial, e novas edições que cheguem enquanto uma escrita já está em andamento são enfileiradas (nunca perdidas, nunca escritas em paralelo).
- A tela e o espaço que você estava vendo (Tarefas/Notas/Calendário/Visão geral + filtro de espaço) agora são restaurados automaticamente após um refresh — cada aba/janela guarda isso de forma independente, então abrir o sistema em duas janelas olhando espaços diferentes não faz uma "roubar" o estado da outra.

## [1.10.040] - 2026-09-22 00:00

### Changed

#### Notas

- Layout completo da tela redesenhado no padrão visual de Tarefas: Cadernos numa coluna própria (com busca, redimensionável arrastando a borda), nota aberta ao lado numa única superfície contínua em vez de duas caixas separadas.
- Removida a cor por nota (seletor de cor, fundo colorido no card) — paleta neutra em todo o fluxo, como no resto do sistema.
- Cadernos: contagem de notas como badge, criar/renomear/excluir/**mover de espaço** pelo menu (⋮), nome com fonte de título.
- Notas: mover para outro caderno arrastando a nota até ele, ou clicando no caderno mostrado no breadcrumb "Espaço › Caderno" dentro da nota (substituiu o botão de mover na barra de ferramentas).
- Pin: continua na lista de cadernos como antes, agora clicável para desafixar direto ali; fixar/excluir na nota aberta viraram botões circulares no cabeçalho, no mesmo padrão do sino de notificações.
- Tags removidas das notas (composer e filtro no topo da tela) — seguem existindo normalmente em Tarefas.
- "Cadernos" e a lista de cadernos/notas puxados um pouco mais à esquerda; barra de formatação e linha de mover/anexar/vincular tarefa voltaram a ficar numa única linha, com divisor sutil entre os grupos.

#### Tarefas

- Modo escuro: ícone de status "Em andamento" e cor das tags reequilibrados para contraste adequado sobre fundo escuro.

#### Geral

- Botão "Sair": corrigida a confirmação de desconexão, que fechava sozinha no mesmo clique em que abria e aparecia fora do lugar na tela.

### Removed

#### Notas

- Modal de nota legado (não usado desde a migração para o layout de Cadernos) e o código morto acumulado da grade antiga de notas coloridas — parte dele colidia com o CSS do editor novo e quebrava o sublinhado do título e o alinhamento da barra de ferramentas.
- Função de arquivar removida da lista de Cadernos — não havia nenhum controle na interface que a ativasse.

### Fixed

#### Notas

- "Nova nota" podia travar num composer em branco ao sair da tela sem digitar nada; agora restaura a última nota aberta do espaço.
- Arrastar uma nota para outro caderno enquanto ela estava aberta desfazia a própria mudança (ordem incorreta entre o commit do editor e a atualização do caderno).
- Três botões da coluna de Cadernos sem `border`/`background` explícitos apareciam com o estilo padrão do navegador fora de um preview em sandbox.

## [1.9.011] - 2026-09-15 01:51

### Added

#### General

- Novo botão **"Sobre"** no rodapé da sidebar, antes de "Modo escuro" — abre uma modal com o logo, nome, slogan, descrição curta do sistema e número da versão instalada.
- **Novo logo/ícone da marca**: ícone de lista com check, em verde sólido (`#3FA087`, a mesma cor `--primary` já usada na sidebar), aplicado em três lugares — favicon da aba do navegador, marca da sidebar (ícone + "Taskin" quando expandida, só o ícone quando minimizada) e modal "Sobre".

### Changed

#### Tarefas

- Dropdown da lista de Status: agora dimensiona conforme o conteúdo em vez de ficar travado exatamente na largura do campo, sem quebrar texto em várias linhas. Só a lista mudou — o campo (trigger) continua do mesmo tamanho.
- Campo Agenda vinculada: data/hora agora em uma linha (fonte normal, menor e um pouco mais escura) e o título da tarefa embaixo, truncado a uma linha.

#### Calendário

- Ao criar uma agenda a partir de uma tarefa, a descrição da tarefa é copiada automaticamente para a descrição do evento.

#### Notas

- Botão de filtro de tags movido do corpo da tela para o topo, logo depois do campo de busca — some automaticamente ao sair da tela de Notas.

#### Geral

- Modal "Sobre": removido o botão "Fechar", mantendo apenas um X no canto superior direito.

### Removed

#### Visão geral

- Seletor de espaço removido do título da tela de Visão geral (ela sempre mostra todos os espaços, então o seletor ali não tinha função).

### Fixed

#### Geral

- Corrigido o favicon do site, que não estava refletindo o novo logo: havia um segundo favicon antigo (PNG, resquício de antes da renomeação para Taskin) ainda declarado no HTML, competindo com o novo SVG. Removida a referência antiga — agora só existe um favicon declarado, com o ícone e a cor atuais do sistema.
## [1.8.044] - 2026-09-05 15:39

### Renomeação: Categorias → Espaços

- "Categoria(s)" renomeada para "Espaço(s)" em todas as referências visíveis: aba de Configurações, rótulos de campo, botões, mensagens de confirmação, agrupamento de tarefas, tela de mover item de espaço, etc. As chaves internas (`data-tab="categorias"`, `catById`, `getOrderedCategories` etc.) foram mantidas intactas, mesmo princípio já usado na renomeação para Taskin.

### Added

#### General

- Novo **seletor de espaço** no topo da tela, antes do título: combo com círculo colorido + nome do espaço + seta, abrindo um menu com a lista de espaços (com marca de seleção), opção "Todos os espaços", "+ Novo espaço" (cria e leva direto para Configurações com o campo em foco) e "Gerenciar espaços" (vai para a aba Espaços). Presente nas telas de Tarefas, Notas, Calendário e Visão geral.
- Lista de espaços removida do menu lateral — a seleção agora é feita inteiramente pelo novo seletor no topo, com o mesmo comportamento de antes (sincroniza agrupamento salvo, visão de calendário salva, limpa a busca).

#### Visão geral (Dashboard)

- Tela renomeada de "Dashboard" para "Visão geral" (título e item de menu).
- Redesenho completo com cinco cards de indicadores no topo: **Tarefas** (total, concluídas/pendentes nos últimos 45 dias, barra de progresso), **Notas** (total, novas na semana, gráfico sparkline dos últimos dias), **Eventos hoje** (contagem, próximo evento, atalho para o Calendário), **Tags mais usadas** (total distintas, top 3 em pills, atalho para Configurações → Tags) e **Itens importantes** (tarefas de prioridade alta/crítica + notas fixadas).
- Segunda linha de cards: **Tarefas por prioridade** (gráfico de rosca com total no centro e legenda com contagem/percentual), **Atividades recentes** (feed real das últimas 4 ações — tarefa concluída, nota criada, agenda criada/atualizada — com ícone, espaço de origem, módulo e horário relativo) e **Próximos eventos** (lista compacta com data/hora, título e categoria colorida).
- Terceira seção: **Indicadores gerais** (taxa de conclusão, % em atraso, criadas vs. concluídas em 30 dias, agendas hoje, carga por espaço).
- Quarta linha: **Notas recentes** (lista com ícone, título, pill do espaço e "Editada hoje/ontem/em DD/MM/AAAA") e **Tarefas importantes** (checkbox, título, pill de prioridade, data amigável "Hoje"/"Amanhã"/data completa, bandeira vermelha para prioridade Crítica).
- Visão geral passou a sempre considerar **todos os espaços**, independente do espaço selecionado no seletor do topo — o restante do sistema continua respeitando o filtro normalmente.
- Rastreamento de `updatedAt` adicionado aos eventos do calendário (não existia antes), permitindo diferenciar "agenda criada" de "agenda atualizada" no feed de atividades.

### Changed

#### Visão geral (Dashboard)

- KPIs de conclusão (card "Tarefas" e "Taxa de conclusão") passaram a considerar apenas tarefas concluídas nos **últimos 45 dias**, não o total histórico.
- Gráfico de rosca "Tarefas por status" substituído por "Tarefas por prioridade", reaproveitando os mesmos dados já usados em outro ponto do dashboard.
- Peso da fonte dos números de destaque reduzido (de extra-negrito para um peso mais simples) em todo o dashboard.
- Tamanhos de fonte gerais do dashboard reduzidos (números, títulos de seção, linhas de lista, rótulos).
- Círculo do gráfico de prioridade aumentado (118px → 150px).
- Layout do card "Próximos eventos" simplificado para o formato compacto (data/hora em uma linha, título, categoria colorida à direita).
- Botão do seletor de espaço com visual menos destacado (borda neutra em vez de preenchimento verde) e levemente mais alto.
- Card "Notas recentes" (formato lista) por notas recentes.

### Removed

#### Visão geral (Dashboard)

- Removidos, por redundância com os novos cards de indicadores: banner de "tarefa crítica e vencida", bloco "Vencidas e Hoje / Esta Semana / Próximas agendas", bloco antigo "Tarefas abertas por prioridade / Produtividade", faixa "Últimas Notas" e seção "Outros pontos de atenção".
## [1.7.040] - 2026-09-02 00:05

### Renomeação do sistema

- Sistema renomeado de "TYVRA Tasks" para **Taskin** em todas as referências visíveis: título da página, marca na sidebar (logo antigo substituído por marca em texto), nome de arquivo padrão sugerido (`taskin.json`), textos de diálogo e metadados de exportação `.ics`.
- As chaves internas de armazenamento (`localStorage`, `IndexedDB`) foram mantidas intactas de propósito, para não causar perda aparente dos dados já salvos pelos usuários.

### Added

#### General

- Perfil do usuário movido do topo da sidebar para um **avatar circular no canto superior direito**, com avatar genérico (ícone) quando não há foto cadastrada.
- Menu dropdown no avatar com as opções **Perfil**, **Configurações** e **Sair** (aciona a desconexão do arquivo).
- Botão de **notificações** (sino) no topo, ainda sem função — placeholder para funcionalidade futura.

#### Sidebar

- Sidebar agora é **expansível/minimizável**, com botão dedicado em formato de círculo flutuante na borda direita, posicionado logo abaixo do nome do sistema.
- No modo minimizado, a sidebar fica só com ícones; a lista de categorias vira um botão único que abre um popover para seleção.
- Alternador de modo escuro/claro sempre fixado no rodapé da sidebar (`margin-top:auto`), na mesma posição em ambos os modos (expandido e minimizado).
- Cor da sidebar fixada permanentemente no esquema escuro, independente do tema geral do sistema — trocar entre modo claro/escuro agora afeta só o restante da tela.
- Largura útil das telas de Notas aumenta automaticamente quando a sidebar está minimizada, aproveitando o espaço liberado.

#### Notes

- Associação de notas com tarefas, no mesmo padrão já usado no calendário: botão "Vincular tarefa" no composer da nota, e seção "Notas" no painel de edição da tarefa listando as vinculadas.
- Ícone do menu "Notas" substituído por um de documento com linhas de texto (mais parecido com anotações).

#### Calendar

- Colunas de data da visão mensal e semanal destacam sábado e domingo com cor diferenciada.
- Eventos com título longo agora quebram linha em vez de estourar a largura da célula (visão mensal).

### Changed

#### Tasks

- Campos "Prazo e hora" e "Recorrência" ficam na mesma linha, lado a lado, com larguras recalculadas para não sobrepor nem cortar texto.
- Coluna de data/hora dimensionada ao próprio conteúdo; Recorrência cresce para ocupar o espaço restante.
- Altura dos campos de data/hora/recorrência padronizada em 34px, alinhados horizontalmente.
- Campos "Status" e "Prioridade" na mesma linha, com distribuição de largura ajustada para dar mais espaço aos botões de prioridade.
- Removidos os textos "Nenhuma agenda/nota vinculada a esta tarefa" — os campos ficam apenas em branco quando vazios.
- Largura do painel de edição fixada em 500px.

#### Calendar

- Campos de data/hora de Início e Fim do composer de evento recalculados para o contexto mais estreito do modal, corrigindo sobreposição.

#### General

- Botão "Desconectar" removido da barra superior — acessível apenas via "Sair" no menu do avatar.
- Nome do arquivo removido da exibição no topo (status do arquivo continua acessível em Configurações → Arquivo).

### Fixed

#### Notes

- Corrigido bug crítico de **duplicação de notas**: o mecanismo de salvamento de segurança (acionado ao trocar de aba/minimizar/fechar) criava uma nova entrada a cada acionamento para notas ainda não salvas, em vez de atualizar a mesma nota. Corrigido tornando a criação idempotente.
- Corrigido o botão de limpar formatação, que ao processar uma seleção dentro de um único parágrafo reconstruía o bloco inteiro, podendo alterar conteúdo fora da seleção e perder quebras de linha. Corrigido usando o `removeFormat` nativo do navegador para esse caso, preservando o restante do conteúdo intacto.

#### Tasks

- Corrigido bug de CSS em que a coluna de Prioridade parou de esticar até a borda direita do painel por reutilizar, por engano, a mesma classe de outra coluna (Prazo e hora); agora usa uma classe própria.

#### Calendar

- Corrigido o cálculo de largura das colunas da visão mensal (bug de `min-width` do CSS Grid) que fazia colunas ficarem com tamanhos desiguais quando havia conteúdo mais longo.

#### Sidebar

- Corrigido o efeito hover do botão de minimizar/expandir, que clareava em vez de escurecer devido a um efeito colateral da cor fixa escura da sidebar; trocado para `filter: brightness()`, que sempre escurece corretamente.
