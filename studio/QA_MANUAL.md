# NAVI Studio 2.0 — roteiro de QA manual

Este roteiro distingue inspeção estática de testes de execução. Marcar um caso como aprovado somente após executá-lo no navegador e registrar evidência.

## Ambiente
- URL após publicação: `https://onsitelimavirtual.github.io/navi-educacional/studio/`
- Navegadores: Chrome Android e Chrome/Firefox desktop.
- Usar primeiro um perfil limpo e depois um perfil com projetos salvos.

## Casos de teste

| ID | Cenário | Resultado esperado |
|---|---|---|
| ST-001 | Abrir o Studio diretamente pela URL | Página carrega sem erro e mostra o menu de módulos |
| ST-002 | Navegar entre os sete módulos | Cada botão exibe somente a área correspondente |
| ST-003 | Analisar projeto vazio | Índice 0/100 e lacunas apresentadas sem exceção |
| ST-004 | Carregar exemplo | Campos preenchidos e análise produz diagnóstico |
| ST-005 | Conferir pesos do Quality Engine | Pesos totalizam 100 e cada lacuna tem recomendação |
| ST-006 | Gerar prompt em cada ambiente | Instrução inclui requisitos, restrições, aceite e ressalva de testes |
| ST-007 | Copiar prompt | Texto copiado ou mensagem de indisponibilidade com alternativa |
| ST-008 | Gerar QA sem requisitos | Casos genéricos criados |
| ST-009 | Gerar QA com requisitos | Um caso adicional por requisito e critérios do projeto |
| ST-010 | Alterar estado dos testes | Contagens são atualizadas corretamente |
| ST-011 | Exportar CSV | Arquivo abre com acentos, colunas e estados corretos |
| ST-012 | Aplicar cada template | Campos correspondentes são preenchidos |
| ST-013 | Gerar Markdown | Documento contém problema, usuários, requisitos, aceite e checklist |
| ST-014 | Salvar e reabrir projeto | Dados permanecem no mesmo navegador |
| ST-015 | Exportar e importar JSON | Projetos são preservados sem duplicação por ID |
| ST-016 | Importar JSON inválido | Mensagem de erro; dados existentes permanecem intactos |
| ST-017 | Simular armazenamento bloqueado/cheio | Interface informa falha sem declarar salvamento |
| ST-018 | Inserir caracteres especiais e textos longos | Sem quebra de layout ou execução de HTML inserido pelo usuário |
| ST-019 | Android em orientação retrato | Menu, formulários e botões utilizáveis sem rolagem horizontal indevida |
| ST-020 | Teclado e foco | Controles alcançáveis e foco visível |
| ST-021 | Atualizar a página | Projetos salvos persistem; estado não salvo não é prometido |
| ST-022 | Confirmar escopo | Nenhuma chamada a IA, backend, execução de código ou teste externo é alegada |

## Evidências a registrar
Para cada caso: data/hora, navegador/versão, dispositivo, resultado (Aprovado/Reprovado/Bloqueado), observação e captura de tela sem dados pessoais.

## Critério de aceite
- Nenhuma falha crítica nos fluxos de salvar, abrir, editar, excluir, importar e exportar.
- Nenhum erro de JavaScript não tratado no console durante os fluxos principais.
- Layout funcional em Android e desktop.
- Exportações válidas e conteúdo consistente.
- Nenhum texto comercial que confunda pontuação heurística com certificação ou QA executado.

**Status inicial:** roteiro criado; testes de navegador ainda não executados.