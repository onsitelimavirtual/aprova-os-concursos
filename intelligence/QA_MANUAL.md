# NAVI Intelligence Engine — QA manual v1

## Escopo
Validar o protótipo local de avaliação por critérios, evidências, KPIs, ações e exportação. Não é teste de integração corporativa nem auditoria de segurança.

## Casos
1. Abrir `intelligence/index.html` e confirmar carregamento sem erro visual.
2. Navegar por todas as seis áreas do menu, inclusive em viewport móvel.
3. Confirmar seis domínios e sete critérios por domínio.
4. Salvar domínio sem avaliação e confirmar pontuação zero.
5. Marcar critérios como parciais e confirmar cálculo de 50% por critério.
6. Marcar todos como evidenciados sem evidências e confirmar que são tratados como parciais.
7. Registrar evidência para um domínio e confirmar que critérios evidenciados desse domínio contam integralmente.
8. Excluir evidência e confirmar recálculo.
9. Registrar evidência não verificada e conferir que o estado aparece como não verificado.
10. Registrar evidência revisada manualmente e conferir contagem.
11. Cadastrar KPI com fórmula, fonte, período e responsável.
12. Excluir KPI e confirmar atualização.
13. Gerar ações de melhoria para critérios sem evidência.
14. Alterar estado de ação e confirmar persistência após recarregar.
15. Cadastrar ação manual e removê-la.
16. Exportar dossiê JSON e validar estrutura e dados.
17. Exportar relatório textual e conferir método e limitações.
18. Recarregar página e confirmar persistência em localStorage.
19. Testar campos longos e caracteres especiais; confirmar renderização segura de texto.
20. Testar navegação por teclado, foco visível e labels dos campos.
21. Testar viewport Android estreito sem rolagem horizontal ou conteúdo cortado.
22. Apagar dados locais e confirmar reinicialização.
23. Confirmar ausência de chamadas a modelos externos, scanner, SIEM, pipeline CI/CD ou APIs corporativas.
24. Confirmar que a interface não declara certificação, conformidade formal ou auditoria independente.

## Resultado da verificação estática
A implementação foi adicionada à branch de feature. A revisão estática do código e os testes manuais em navegador/dispositivo ainda precisam ser concluídos antes da aprovação de release. Não considerar esta lista como executada.
