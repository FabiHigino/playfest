
# PlayFest 

Aplicação web interativa para dinâmicas de grupo, festas e eventos temáticos, com sorteio animado de participantes e quadro de desafios personalizável.

## Funcionalidades

- **Temas visuais:** Carnaval, Páscoa, Festa Junina, Halloween, Natal, Ano Novo, Aniversário e modo Personalizado (cores livres).
- **Cadastro flexível:** Adição manual de participantes e desafios (principais e secundários) ou importação em lote via planilhas `.xls`, `.xlsx` e `.csv`.
- **Sorteio justo:** Animação com confetes e controle de rodada para não repetir participantes antes que todos joguem.
- **Quadro interativo:** Trava de 1 carta por rodada, visualização de cartas já abertas e modal com opção de desafio principal ou secundário.
- **Persistência na sessão:** Os dados do evento ficam salvos no `sessionStorage` enquanto a aba estiver aberta.

## Tecnologias utilizadas

- HTML5
- CSS
- JavaScript
- SheetJS

## Como usar

1. Abra o link publicado no GitHub Pages (ou abra o arquivo `index.html` no navegador).
2. Configure o nome do evento, a quantidade de números do quadro e o tema visual.
3. Adicione os participantes e os desafios.
4. Clique em **Iniciar PlayFest**, sorteie um participante e escolha uma carta no quadro.
