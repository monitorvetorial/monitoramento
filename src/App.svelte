<svelte:options runes={true} />

<script lang="ts">
  import { cities, causes, navItems, type NavItem, type RouteKey } from './lib/data';

  type ProfileKey = 'admin_master' | 'admin' | 'usuario';
  type ManagementTab = 'conta' | 'operadores' | 'integracoes';
  type TagKey = 'sala_crise' | 'massiva' | 'pendencia_tecnica';

  type Operator = {
    nome: string;
    email: string;
    perfil: ProfileKey;
    status: 'Ativo' | 'Pendente';
  };

  type TagOption = {
    key: TagKey;
    label: string;
    sla: string;
    subtitle: string;
    className: string;
    icon: string;
  };

  const routeMap = new Map(navItems.map((item) => [item.path, item.key]));

  const placeholderText: Record<Exclude<RouteKey, 'formulario' | 'gestao' | 'painel'>, { title: string; text: string }> = {
    login: {
      title: 'Login',
      text: 'Área de autenticação com Supabase. Vamos conectar login, permissões e sessão quando você definir o fluxo.'
    },
    dashboard: {
      title: 'Dashboard',
      text: 'Espaço reservado para métricas, indicadores e visões consolidadas.'
    }
  };

  const operators: Operator[] = [
    { nome: 'Pablo Freitas', email: 'pablo@empresa.com', perfil: 'admin_master', status: 'Ativo' },
    { nome: 'Ana Costa', email: 'ana@empresa.com', perfil: 'admin', status: 'Ativo' },
    { nome: 'Lucas Silva', email: 'lucas@empresa.com', perfil: 'usuario', status: 'Pendente' }
  ];

  const profileLabels: Record<ProfileKey, string> = {
    admin_master: 'Admin Master',
    admin: 'Admin',
    usuario: 'Usuário'
  };

  const profileDescriptions: Record<ProfileKey, string> = {
    admin_master: 'Acesso total a operadores e parâmetros sensíveis da operação.',
    admin: 'Gerencia operadores, mas sem acesso aos segredos de integração.',
    usuario: 'Acessa apenas a conta própria e a operação do dia a dia.'
  };

  const tagOptions: TagOption[] = [
    {
      key: 'sala_crise',
      label: 'Sala de Crise',
      sla: '8 Horas',
      subtitle: 'Muito crítico · SLA 8h · Prioridade máxima',
      className: 'crisis',
      icon: '🚨'
    },
    {
      key: 'massiva',
      label: 'Massiva',
      sla: '8 Horas',
      subtitle: 'Crítico · SLA 8h',
      className: 'massiva',
      icon: '⚠️'
    },
    {
      key: 'pendencia_tecnica',
      label: 'Pendência Técnica',
      sla: '24 Horas',
      subtitle: 'Moderado · SLA 24h',
      className: 'pendencia',
      icon: '🛠️'
    }
  ];

  const panelSummary = [
    { label: 'TOTAL TTKS', value: 12, accent: 'navy' },
    { label: 'MASSIVA', value: 4, accent: 'orange' },
    { label: 'PENDÊNCIA TÉC.', value: 8, accent: 'violet' },
    { label: 'SALA DE CRISE', value: 0, accent: 'red' }
  ];

  const panelQuickLinks = [
    { label: 'SIGO', icon: '/painel-icons/sigo.png' },
    { label: 'NAF', icon: '/painel-icons/naf.png' },
    { label: 'ALM', icon: '/painel-icons/alm.png' }
  ];

  const panelGroups: { title: string; rows: PanelRow[] }[] = [
    {
      title: 'NORTE',
      rows: [
        {
          ttk: 'TT_00031666/2026',
          idServico: '—',
          sp: '173',
          observacao: 'Equipe segue batendo a rede para encontrar o problema na rede, nova atualização 20:30h',
          atualizado: 'atualizado às 19:29 por Fagner Rosa · atendimento 27/03/2026',
          slaPct: 99,
          slaColor: 'danger',
          cidade: 'Santa Rosa',
          tag: 'Massiva',
          tagClass: 'massiva',
          dataInicio: '27/03 16:02'
        },
        {
          ttk: 'TT_00031766/2026',
          idServico: 'VIVO|TNI',
          sp: 'SP45',
          observacao: 'Será atendido após TT_00031766/2026',
          atualizado: 'atualizado às 17:59 por Fagner Rosa · atendimento 27/03/2026',
          slaPct: 76,
          slaColor: 'warning',
          cidade: 'Três de Maio',
          tag: 'Massiva',
          tagClass: 'massiva',
          dataInicio: '27/03 17:52'
        }
      ]
    },
    {
      title: 'SUL',
      rows: []
    },
    {
      title: 'SERRA',
      rows: [
        {
          ttk: 'TT_00031048/2026',
          idServico: 'VIVO|CEN-70751648-069',
          sp: '100',
          observacao: 'Será atendido amanhã 28/03',
          atualizado: 'atualizado às 19:04 por Thiago Diniz · atendimento 28/03/2026',
          slaPct: 100,
          slaColor: 'danger',
          cidade: 'Canela',
          tag: 'Pendência Técnica',
          tagClass: 'pendencia',
          dataInicio: '26/03 09:34'
        },
        {
          ttk: 'TT_00031599/2026',
          idServico: 'VIVO|TOR-56311496-069',
          sp: '195',
          observacao: 'Será atendido amanhã 28/03',
          atualizado: 'atualizado às 17:19 por Leonardo Hauch · atendimento 28/03/2026',
          slaPct: 39,
          slaColor: 'safe',
          cidade: 'Taquara',
          tag: 'Pendência Técnica',
          tagClass: 'pendencia',
          dataInicio: '27/03 14:32'
        },
        {
          ttk: 'TT_00031633/2026',
          idServico: 'XPLAY|399990039',
          sp: '175',
          observacao: 'Será atendido amanhã 28/03',
          atualizado: 'atualizado às 17:19 por Leonardo Hauch · atendimento 28/03/2026',
          slaPct: 34,
          slaColor: 'safe',
          cidade: 'Gramado',
          tag: 'Pendência Técnica',
          tagClass: 'pendencia',
          dataInicio: '27/03 15:44'
        },
        {
          ttk: 'TT_00031721/2026',
          idServico: 'VIVO|IJH-74456779-069',
          sp: '32',
          observacao: 'Será atendido amanhã 28/03',
          atualizado: 'atualizado às 17:18 por Leonardo Hauch · atendimento 28/03/2026',
          slaPct: 30,
          slaColor: 'safe',
          cidade: 'Igrejinha',
          tag: 'Pendência Técnica',
          tagClass: 'pendencia',
          dataInicio: '27/03 16:50'
        },
        {
          ttk: 'TT_00031728/2026',
          idServico: '—',
          sp: '119',
          observacao: 'Será atendido 28/03',
          atualizado: 'atualizado às 17:11 por Fagner Rosa · atendimento 28/03/2026',
          slaPct: 28,
          slaColor: 'safe',
          cidade: 'Gramado',
          tag: 'Pendência Técnica',
          tagClass: 'pendencia',
          dataInicio: '27/03 17:08'
        }
      ]
    },
    {
      title: 'TAQUARI',
      rows: [
        {
          ttk: 'TT_00031521/2026',
          idServico: 'VIVO|ETA-60125312-069',
          sp: '35',
          observacao: 'Será atendido amanhã 28/03',
          atualizado: 'atualizado às 19:11 por Fagner Rosa · atendimento 28/03/2026',
          slaPct: 100,
          slaColor: 'danger',
          cidade: 'Estrela',
          tag: 'Massiva',
          tagClass: 'massiva',
          dataInicio: '27/03 11:27'
        }
      ]
    }
  ];

  const panelTagPriority: Record<string, number> = {
    'Sala de Crise': 0,
    Massiva: 1,
    'Pendência Técnica': 2
  };

  const initialDescription = 'Região acionada, aguardando disponibilidade de equipe';

  let currentRoute = $state(getRouteFromPath(window.location.pathname));
  let selectedCity = $state('');
  let currentProfile = $state<ProfileKey>('admin_master');
  let managementTab = $state<ManagementTab>('conta');
  let startDateTime = $state(formatNowLocalInput());
  let ttk = $state('');
  let idServico = $state('');
  let ard = $state('');
  let sp = $state('');
  let clientesAfetados = $state('');
  let ctos = $state('');
  let causaSigo = $state('');
  let rua = $state('');
  let bairro = $state('');
  let descricaoInicial = $state(initialDescription);
  let observacoesEquipe = $state('');
  let selectedTag = $state<TagKey | ''>('');
  let selectedPhotos = $state<string[]>([]);
  let copyFeedback = $state('Copiar');
  let panelScope = $state<PanelScope>('todos');

  function getRouteFromPath(pathname: string): RouteKey {
    return routeMap.get(pathname) ?? 'formulario';
  }

  function navigate(item: NavItem) {
    if (currentRoute === 'formulario' && item.key !== 'formulario') {
      resetForm();
    }

    window.location.assign(item.path);
  }

  function handlePopState() {
    const nextRoute = getRouteFromPath(window.location.pathname);

    if (currentRoute === 'formulario' && nextRoute !== 'formulario') {
      resetForm();
    }

    currentRoute = nextRoute;
  }

  function setProfile(profile: ProfileKey) {
    currentProfile = profile;
    if (!(profile === 'admin_master' || profile === 'admin') && managementTab === 'operadores') {
      managementTab = 'conta';
    }
    if (profile !== 'admin_master' && managementTab === 'integracoes') {
      managementTab = 'conta';
    }
  }

  function formatNowLocalInput() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  function formatHourMinute(value: Date) {
    return value.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  function formatDateTime(value: string) {
    if (!value) return '';
    const [datePart, timePart] = value.split('T');
    if (!datePart || !timePart) return '';
    const [year, month, day] = datePart.split('-');
    const [hours = '00', minutes = '00'] = timePart.split(':');
    return `${day}/${month}/${year} ${hours}:${minutes}:00`;
  }

  function buildLocationUrl() {
    const parts = [rua.trim(), selectedCity.trim(), bairro.trim(), 'RS'].filter(Boolean);
    if (parts.length === 0) return '';
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(parts.join(' '))}`;
  }

  function formatMaskLine(label: string, value: string) {
    return `${label}: ${value}`;
  }

  function resetForm() {
    ttk = '';
    idServico = '';
    ard = '';
    sp = '';
    clientesAfetados = '';
    ctos = '';
    causaSigo = '';
    rua = '';
    bairro = '';
    selectedCity = '';
    startDateTime = formatNowLocalInput();
    descricaoInicial = initialDescription;
    observacoesEquipe = '';
    selectedTag = '';
    selectedPhotos = [];
    copyFeedback = 'Copiar';
  }

  async function copyMask() {
    try {
      await navigator.clipboard.writeText(generatedMask);
      copyFeedback = 'Copiado';
      window.setTimeout(() => {
        copyFeedback = 'Copiar';
      }, 1500);
    } catch {
      copyFeedback = 'Falhou';
      window.setTimeout(() => {
        copyFeedback = 'Copiar';
      }, 1500);
    }
  }

  function handlePhotoSelection(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const files = Array.from(input.files ?? []).slice(0, 2);
    selectedPhotos = files.map((file) => file.name);
    if (input.files && input.files.length > 2) {
      input.value = '';
    }
  }

  const selectedCityData = $derived(cities.find((city) => city.value === selectedCity));
  const activeTag = $derived(tagOptions.find((tag) => tag.key === selectedTag) ?? null);
  const canManageOperators = $derived(currentProfile === 'admin_master' || currentProfile === 'admin');
  const canManageIntegrations = $derived(currentProfile === 'admin_master');
  const pageTitle = $derived(navItems.find((item) => item.key === currentRoute)?.label ?? 'Painel');
  const painelAtualizadoEm = formatHourMinute(new Date());
  const sortedPanelGroups = panelGroups.map((group) => ({
    ...group,
    rows: [...group.rows].sort((a, b) => {
      const priorityDiff = (panelTagPriority[a.tag] ?? 99) - (panelTagPriority[b.tag] ?? 99);
      if (priorityDiff !== 0) return priorityDiff;
      return b.slaPct - a.slaPct;
    })
  }));
  const generatedMask = $derived.by(() => {
    const causaRaiz = causaSigo || 'FORA DE SERVIÇO';
    const localizacao = buildLocationUrl();
    const dataInicioFormatada = formatDateTime(startDateTime);
    const sla = activeTag?.sla ?? '';

    return [
      formatMaskLine('TTK', ttk),
      formatMaskLine('ID DE SERVIÇO', idServico),
      formatMaskLine('CAUSA RAIZ', causaRaiz),
      formatMaskLine('TAG', activeTag?.label ?? ''),
      formatMaskLine('ARD', ard),
      formatMaskLine('SP', sp),
      formatMaskLine('CTOs', ctos),
      formatMaskLine('CLIENTES AFETADOS', clientesAfetados),
      formatMaskLine('RUA', rua),
      formatMaskLine('BAIRRO', bairro),
      formatMaskLine('CIDADE', selectedCity),
      formatMaskLine('LOCALIZAÇÃO', localizacao),
      formatMaskLine('DATA INÍCIO', dataInicioFormatada),
      formatMaskLine('DATA FIM', ''),
      formatMaskLine('OBSERVAÇÕES PARA A EQUIPE', observacoesEquipe),
      '',
      formatMaskLine('SLA', sla),
      formatMaskLine('MATERIAL GASTO', ''),
      '',
      'SIM: ( ) Não alterar escrita, apenas coloque o X sem espaço se gasto material FiBrasil',
      'NÃO: ( ) Não alterar escrita, apenas coloque o X sem espaço se gasto material FiBrasil',
      '',
      'ENDEREÇO COMPLEMENTAR DA ATIVIDADE REALIZADA:',
      'Metragem cabo aplicado: ',
      'Metragem cabo retirado: ',
      '',
      'DESCREVA SUA ATIVIDADE:',
      '    ',
      'CAUSA DA FALHA IDENTIFICADA NO LOCAL? ',
      '',
      'EQUIPE:'
    ].join('\n');
  });

  $effect(() => {
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  });
</script>

<svelte:head>
  <title>{pageTitle} | Painel de Inserção e Encaminhamento</title>
</svelte:head>

<div class="app-shell">
  <header class="topbar">
    <div class="brand">
      <span class="brand-icon">⌁</span>
      <strong>PAINEL DE INSERÇÃO E ENCAMINHAMENTO</strong>
    </div>

    <nav class="nav">
      {#each navItems as item}
        <button
          class:active={currentRoute === item.key}
          type="button"
          onclick={() => navigate(item)}
        >
          {item.label}
        </button>
      {/each}
    </nav>
  </header>

  <main class="page">
    {#if currentRoute === 'formulario'}
      <section class="form-layout">
        <div class="panel card">
          <div class="grid two-columns">
            <label class="field span-3">
              <span>TTK *</span>
              <input bind:value={ttk} placeholder="Ex.: TT_00021052/2026" />
            </label>

            <label class="field span-3">
              <span>ID SERVIÇO</span>
              <input bind:value={idServico} placeholder="Ex.: VIVO|UGN-66656664-069" />
            </label>

            <label class="field span-2">
              <span>ARD</span>
              <input bind:value={ard} placeholder="Ex.: RSVAI_G1101" />
            </label>

            <label class="field span-2">
              <span>SP</span>
              <input bind:value={sp} placeholder="Ex.: 236" />
            </label>

            <label class="field span-2">
              <span>CLIENTES AFETADOS</span>
              <input bind:value={clientesAfetados} placeholder="Ex.: 10" />
            </label>

            <label class="field span-3">
              <span>CTOS</span>
              <input bind:value={ctos} placeholder="Ex.: I01G01882, I01G01884" />
            </label>

            <label class="field span-3">
              <span>CAUSA DA ABERTURA NO SIGO</span>
              <select bind:value={causaSigo}>
                <option value="">Selecione a causa de abertura do SIGO</option>
                {#each causes as cause}
                  <option value={cause}>{cause}</option>
                {/each}
              </select>
            </label>

            <label class="field span-4">
              <span>RUA</span>
              <input bind:value={rua} placeholder="Ex.: Rua Presidente Franklin Roosevelt 328" />
            </label>

            <label class="field span-2">
              <span>BAIRRO</span>
              <input bind:value={bairro} placeholder="Ex.: Centro" />
            </label>

            <label class="field span-2">
              <span>CIDADE *</span>
              <select bind:value={selectedCity}>
                <option value="">Selecione a cidade</option>
                {#each cities as city}
                  <option value={city.value}>{city.value}</option>
                {/each}
              </select>
            </label>

            <label class="field span-2">
              <span>REGIÃO</span>
              <input value={selectedCityData?.grupo ?? ''} placeholder="Definida pela cidade" readonly />
            </label>

            <label class="field span-2">
              <span>DATA INÍCIO *</span>
              <input type="datetime-local" bind:value={startDateTime} />
            </label>

            <label class="field full">
              <span>DESCRIÇÃO INICIAL (PAINEL) *</span>
              <input bind:value={descricaoInicial} />
            </label>

            <label class="field full no-resize">
              <span>OBSERVAÇÕES PARA A EQUIPE</span>
              <textarea bind:value={observacoesEquipe} rows="5" placeholder="Informações adicionais, cuidados, detalhes relevantes para a equipe..."></textarea>
            </label>
          </div>

          <div class="tag-section">
            <span>TAG *</span>
            <div class="tag-row severity-row">
              {#each tagOptions as tag}
                <button
                  class={`tag ${tag.className}`}
                  class:selected={selectedTag === tag.key}
                  type="button"
                  onclick={() => (selectedTag = tag.key)}
                >
                  <span class="tag-icon">{tag.icon}</span>
                  <span class="tag-copy">
                    <strong>{tag.label.toUpperCase()}</strong>
                  </span>
                </button>
              {/each}
            </div>
          </div>

          <div class="action-row">
            <button class="primary" type="button">Salvar no Painel</button>
            <button class="secondary" type="button" onclick={resetForm}>Limpar</button>
          </div>
        </div>

        <aside class="card sidecard">
          <div class="sidecard-header">
            <div class="sidecard-title">Máscara para copiar (edite se necessário)</div>
            <div class="sidecard-actions">
              <button class="secondary compact" type="button" onclick={copyMask}>{copyFeedback}</button>
              <button class="secondary compact" type="button">Telegram</button>
            </div>
          </div>

          <pre class="mask-preview">{generatedMask}</pre>

          <div class="upload-box">
            <span>Fotos para enviar (opcional, máx. 2)</span>
            <label class="upload-dropzone">
              <input class="file-input" type="file" accept="image/*" multiple onchange={handlePhotoSelection} />
              <div class="upload-visual">
                <div class="upload-badge">📷</div>
                <strong>Selecionar até 2 fotos</strong>
                <small>Clique para escolher imagens da atividade</small>
                {#if selectedPhotos.length > 0}
                  <div class="upload-files">{selectedPhotos.join(' | ')}</div>
                {/if}
              </div>
            </label>
          </div>
        </aside>
      </section>
    {:else if currentRoute === 'painel'}
      <section class="panel-page">
        <div class="panel-toolbar">
          <div class="panel-summary card">
            {#each panelSummary as item, index}
              <div class="summary-item" class:with-divider={index < panelSummary.length - 1}>
                <strong class={`accent-${item.accent}`}>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            {/each}
          </div>

          <div class="panel-links">
            {#each panelQuickLinks as item}
              <button class="panel-link card" type="button">
                <span class="panel-link-logo"><img src={item.icon} alt={item.label} /></span>
                <small>{item.label}</small>
              </button>
            {/each}
          </div>

          <div class="panel-filters">
            <div class="scope-switch card">
              <button class:active={panelScope === 'hoje'} type="button" onclick={() => (panelScope = 'hoje')}>Hoje</button>
              <button class:active={panelScope === 'todos'} type="button" onclick={() => (panelScope = 'todos')}>Todos</button>
            </div>

            <div class="live-status">
              <span class="live-dot"></span>
              <span>ao vivo</span>
            </div>

            <div class="updated-at">Atualizado às {painelAtualizadoEm}</div>
          </div>
        </div>

        <section class="panel-board">
          <div class="panel-columns">
            <span>TTKs</span>
            <span>ID de Serviço</span>
            <span>SP</span>
            <span>Observações</span>
            <span>SLA</span>
            <span>Cidade</span>
            <span>TAG</span>
            <span>Dat. Início</span>
            <span></span>
          </div>

          {#each sortedPanelGroups as group}
            <div class="region-block">
              <div class="region-title">{group.title}</div>

              {#if group.rows.length === 0}
                <div class="empty-region">—</div>
              {:else}
                {#each group.rows as row}
                  <div class="panel-row">
                    <div class="mono-cell">{row.ttk}</div>
                    <div class="mono-cell">{row.idServico}</div>
                    <div>{row.sp}</div>
                    <div class="obs-cell">
                      <div class="obs-main">{row.observacao}</div>
                      <div class="obs-meta">{row.atualizado}</div>
                      <div class="obs-actions">
                        <button class="secondary compact" type="button">Editar</button>
                        <button class="secondary compact" type="button">Solicitar atualização</button>
                      </div>
                    </div>
                    <div class="sla-cell">
                      <div class={`sla-bar ${row.slaColor}`}></div>
                      <span class={`sla-${row.slaColor}`}>{row.slaPct}%</span>
                    </div>
                    <div>{row.cidade}</div>
                    <div><span class={`table-tag ${row.tagClass}`}>{row.tag}</span></div>
                    <div>{row.dataInicio}</div>
                    <div class="delete-cell"><button class="btn-delete" type="button">🗑</button></div>
                  </div>
                {/each}
              {/if}
            </div>
          {/each}
        </section>
      </section>
    {:else if currentRoute === 'gestao'}
      <section class="management-layout">
        <div class="card management-intro">
          <div>
            <p class="eyebrow">Gestão</p>
            <h1>Perfis, operadores e integrações</h1>
            <p>
              Essa área já foi preparada para os três perfis do sistema e para os dados que depois serão lidos por uma
              edge function.
            </p>
          </div>

          <div class="profile-switcher">
            <span>Perfil em visualização</span>
            <div class="segmented-control">
              {#each Object.entries(profileLabels) as [key, label]}
                <button
                  class:active={currentProfile === key}
                  type="button"
                  onclick={() => setProfile(key as ProfileKey)}
                >
                  {label}
                </button>
              {/each}
            </div>
            <p>{profileDescriptions[currentProfile]}</p>
          </div>
        </div>

        <div class="management-summary">
          <article class="card summary-card">
            <span class="summary-label">Perfil atual</span>
            <strong>{profileLabels[currentProfile]}</strong>
            <p>{profileDescriptions[currentProfile]}</p>
          </article>

          <article class="card summary-card">
            <span class="summary-label">Operadores</span>
            <strong>3 cadastrados</strong>
            <p>Cadastro, redefinição de senha, mudança de perfil e exclusão centralizados.</p>
          </article>

          <article class="card summary-card">
            <span class="summary-label">Integrações</span>
            <strong>Telegram + Google</strong>
            <p>Token, grupos, credenciais e Sheets em um único lugar para leitura posterior.</p>
          </article>
        </div>

        <div class="card management-card">
          <div class="tab-row">
            <button
              class:active={managementTab === 'conta'}
              type="button"
              onclick={() => (managementTab = 'conta')}
            >
              Minha conta
            </button>

            <button
              class:active={managementTab === 'operadores'}
              class:locked={!canManageOperators}
              type="button"
              onclick={() => canManageOperators && (managementTab = 'operadores')}
            >
              Operadores
            </button>

            <button
              class:active={managementTab === 'integracoes'}
              class:locked={!canManageIntegrations}
              type="button"
              onclick={() => canManageIntegrations && (managementTab = 'integracoes')}
            >
              Integrações
            </button>
          </div>

          {#if managementTab === 'conta'}
            <div class="management-panel">
              <div class="panel-header">
                <div>
                  <p class="eyebrow">Acesso pessoal</p>
                  <h2>Atualizar dados da conta</h2>
                </div>
                <span class="permission-pill">Disponível para qualquer operador</span>
              </div>

              <div class="grid management-grid">
                <label class="field">
                  <span>Nome</span>
                  <input value="Pablo Freitas" />
                </label>

                <label class="field">
                  <span>E-mail</span>
                  <input value="pablo@empresa.com" />
                </label>

                <label class="field">
                  <span>Nova senha</span>
                  <input type="password" value="12345678" />
                </label>

                <label class="field">
                  <span>Confirmar nova senha</span>
                  <input type="password" value="12345678" />
                </label>
              </div>

              <div class="action-row">
                <button class="primary" type="button">Salvar alterações</button>
                <button class="secondary" type="button">Cancelar</button>
              </div>
            </div>
          {/if}

          {#if managementTab === 'operadores'}
            <div class="management-panel">
              <div class="panel-header">
                <div>
                  <p class="eyebrow">Administração</p>
                  <h2>Gerenciar operadores</h2>
                </div>
                <span class="permission-pill">Disponível para admin_master e admin</span>
              </div>

              <div class="split-management">
                <div class="subcard">
                  <h3>Novo operador</h3>
                  <div class="grid management-grid">
                    <label class="field">
                      <span>Nome</span>
                      <input placeholder="Nome do operador" />
                    </label>

                    <label class="field">
                      <span>E-mail</span>
                      <input placeholder="email@empresa.com" />
                    </label>

                    <label class="field">
                      <span>Perfil</span>
                      <select>
                        <option value="usuario">Usuário</option>
                        <option value="admin">Admin</option>
                        {#if currentProfile === 'admin_master'}
                          <option value="admin_master">Admin Master</option>
                        {/if}
                      </select>
                    </label>

                    <label class="field">
                      <span>Senha provisória</span>
                      <input placeholder="Defina uma senha inicial" />
                    </label>
                  </div>

                  <div class="action-row compact-actions">
                    <button class="primary" type="button">Criar operador</button>
                  </div>
                </div>

                <div class="subcard">
                  <h3>Operadores cadastrados</h3>
                  <div class="operator-list">
                    {#each operators as operator}
                      <article class="operator-card">
                        <div>
                          <strong>{operator.nome}</strong>
                          <p>{operator.email}</p>
                        </div>

                        <div class="operator-meta">
                          <span class="mini-pill">{profileLabels[operator.perfil]}</span>
                          <span class="mini-pill status">{operator.status}</span>
                        </div>

                        <div class="operator-actions">
                          <button class="secondary compact" type="button">Resetar senha</button>
                          <button class="secondary compact" type="button">Mudar perfil</button>
                          <button class="secondary compact danger-text" type="button">Deletar</button>
                        </div>
                      </article>
                    {/each}
                  </div>
                </div>
              </div>
            </div>
          {/if}

          {#if managementTab === 'integracoes'}
            <div class="management-panel">
              <div class="panel-header">
                <div>
                  <p class="eyebrow">Configurações sensíveis</p>
                  <h2>Telegram e Google Sheets</h2>
                </div>
                <span class="permission-pill danger-pill">Somente admin_master</span>
              </div>

              <div class="grid integration-grid">
                <label class="field">
                  <span>Grupo Telegram Norte</span>
                  <input placeholder="ID do grupo da Região Norte" />
                </label>

                <label class="field">
                  <span>Grupo Telegram Sul</span>
                  <input placeholder="ID do grupo da Região Sul" />
                </label>

                <label class="field">
                  <span>Grupo Telegram Serra</span>
                  <input placeholder="ID do grupo da Região Serra" />
                </label>

                <label class="field">
                  <span>Grupo Telegram Taquari</span>
                  <input placeholder="ID do grupo da Região Taquari" />
                </label>

                <label class="field full">
                  <span>Token do bot do Telegram</span>
                  <input type="password" placeholder="Cole aqui o token do bot" />
                </label>

                <label class="field full">
                  <span>Credenciais Google</span>
                  <textarea rows="7" placeholder="JSON da service account ou credencial equivalente"></textarea>
                </label>

                <label class="field full">
                  <span>Planilha Google Sheets</span>
                  <input placeholder="Cole a URL completa ou o ID da planilha" />
                </label>
              </div>

              <div class="integration-note">
                Esses valores ficarão salvos no banco para leitura pela edge function, sem depender de servidor próprio.
              </div>

              <div class="action-row">
                <button class="primary" type="button">Salvar integrações</button>
                <button class="secondary" type="button">Testar conexão depois</button>
              </div>
            </div>
          {/if}
        </div>
      </section>
    {:else}
      <section class="placeholder card">
        <p class="eyebrow">{placeholderText[currentRoute].title}</p>
        <h1>{placeholderText[currentRoute].title}</h1>
        <p>{placeholderText[currentRoute].text}</p>
      </section>
    {/if}
  </main>
</div>



















