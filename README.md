# Meu Semestre 📚

Um organizador simples de tarefas da faculdade, feito para praticar os fundamentos de JavaScript. A página permite anotar trabalhos e provas, acompanhar o que já foi concluído e manter as informações salvas no próprio navegador.

## O que dá para fazer

- Adicionar tarefa com matéria, prazo e prioridade.
- Marcar e desmarcar uma tarefa como concluída.
- Filtrar tarefas pendentes, concluídas ou ver todas.
- Buscar pelo nome da tarefa ou da matéria.
- Remover tarefas e acompanhar o resumo de progresso.
- Fechar ou reabrir a página sem perder os dados salvos no navegador.

## Tecnologias e conceitos

- **HTML** para organizar o conteúdo e o formulário.
- **CSS** para cores, cartões, espaçamento e adaptação a telas menores.
- **JavaScript puro** para eventos, listas, filtros e atualização da página.
- **localStorage** para salvar e recuperar tarefas no navegador.

O projeto não precisa de instalação, bibliotecas ou conta. Ele é intencionalmente pequeno para que cada parte possa ser entendida e alterada durante os estudos.

## Direção visual

A interface combina a fonte Space Grotesk nos títulos e Manrope nos textos com tons de azul-ardósia, verde-lima e fundo claro. Os cartões, filtros e botões seguem uma hierarquia consistente; os espaçamentos e o layout se ajustam para telas menores.

## Como abrir

1. Baixe ou clone este repositório.
2. Abra a pasta `public`.
3. Abra o arquivo `index.html` em um navegador.

As tarefas ficam guardadas no navegador e no dispositivo em que a página foi usada. Para recomeçar com a lista de demonstração, limpe os dados locais do site no navegador.

## Organização dos arquivos

```text
Projeto-JavaScript/
├── README.md
└── public/
    ├── index.html  # estrutura da página
    ├── style.css   # visual e layout responsivo
    ├── app.js      # tarefas, filtros e armazenamento
    └── favicon.svg # símbolo do projeto no navegador
```

## Próximas ideias

- Adicionar uma edição simples de tarefa.
- Separar as tarefas por semestre.
- Permitir escolher cores para cada matéria.

## Fontes visuais

Os ícones são da biblioteca Lucide e as fontes Space Grotesk e Manrope são carregadas do Google Fonts quando há conexão com a internet. A lista e as funções principais trabalham localmente.
