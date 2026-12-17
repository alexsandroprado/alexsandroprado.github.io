Quanto a sua nota sobe a cada hora a mais de estudo? Quanto vale uma casa com um quarto extra? Por trás de perguntas assim costuma estar uma velha conhecida da estatística: a regressão linear.

Hoje, qualquer programa calcula uma regressão em segundos. Mas a técnica levou mais de um século para ficar pronta, e sua história passa por um astro perdido no céu, sementes de ervilha e a altura de mais de 200 famílias.

## Você já convive com a regressão

A ideia é simples: usar o que já foi observado para medir uma relação ou estimar um valor ainda desconhecido. Quando há apenas duas variáveis, essa relação vira uma reta. Ela aparece em situações bem comuns:

- **Moradia:** quanto vale uma casa, considerando a área, os quartos e a localização;
- **Conta de luz:** quanto ela deve subir nos meses mais quentes, com o ar-condicionado ligado;
- **Transporte:** quanto tempo leva uma entrega, de acordo com a distância e o trânsito;
- **Comércio:** quanto a loja deve vender no mês, com base no preço, nas promoções e na época do ano;
- **Empresas:** quanto de um custo é fixo e quanto varia com a produção;
- **Trabalho:** quanto o salário aumenta, em média, a cada ano adicional de estudo.

Na prática, alguns desses exemplos usam modelos mais sofisticados. Ainda assim, a regressão linear costuma ser o ponto de partida para entendê-los.

## Um astro perdido no céu

Em 1º de janeiro de 1801, o italiano Giuseppe Piazzi descobriu Ceres. Poucas semanas depois, o astro sumiu no brilho do Sol. Onde procurá-lo quando voltasse a ficar visível?

Com as poucas observações disponíveis, um jovem matemático chamado Carl Friedrich Gauss calculou a posição, e Ceres foi reencontrado em dezembro do mesmo ano (Teets; Whitehead, 1999). Não há certeza de que ele tenha usado os mínimos quadrados nessa conta, mas o episódio mostra bem o desafio da época: tirar boas conclusões de medições imperfeitas.

Como todo instrumento tinha algum erro, os pontos observados nunca caíam certinhos sobre uma única curva. Então, qual linha escolher?

A resposta foi o **método dos mínimos quadrados**, que funciona assim:

1.  mede-se a distância vertical entre cada ponto e a linha (o erro);
2.  eleva-se cada erro ao quadrado;
3.  somam-se todos eles;
4.  escolhe-se a linha que der a menor soma.

Por que elevar ao quadrado? Porque, assim, os erros positivos e negativos não se anulam, e os erros grandes pesam mais.

Quem publicou primeiro foi o francês Adrien-Marie Legendre, no apêndice de um livro sobre a órbita dos cometas (Legendre, 1805). Quatro anos depois, Gauss (1809) apresentou o mesmo método e afirmou que já o usava desde 1795. Legendre não gostou, e a briga pela autoria ficou famosa. Para Stigler (1981), é provável que Gauss conhecesse mesmo a técnica antes, embora isso não esteja comprovado.

## Das ervilhas às famílias: de onde vem o nome

O método já existia, mas ainda não se chamava regressão. O nome veio décadas depois, com o inglês Francis Galton, que estudava a hereditariedade.

Em 1875, Galton distribuiu sementes de ervilha-de-cheiro a sete amigos, que as plantaram e devolveram as sementes da geração seguinte (Stanton, 2001). O resultado chamou a atenção: sementes grandes geravam sementes grandes, mas, em média, um pouco menores do que as de origem. Com as pequenas, acontecia o contrário. Galton chamou isso primeiro de “reversão” e, mais tarde, de “regressão” (O’Connor; Robertson, 2003).

E com pessoas, aconteceria o mesmo? Para descobrir, ele comparou a altura de 928 filhos adultos com a de seus pais, em um total de 205 casais (Galton, 1886). O padrão se repetiu: os filhos ficavam mais perto da média do que os pais, com cerca de dois terços do desvio deles. Ou seja, se os pais estivessem 9 cm acima da média, os filhos ficariam, em média, 6 cm acima.

Você provavelmente já viu algo parecido. Quem tira uma nota excepcional em uma prova costuma ir bem na seguinte, só que um pouco mais perto da sua média. Parte do primeiro resultado provavelmente foi sorte.

> Vale um parêntese: Galton também é apontado como fundador da eugenia (O’Connor; Robertson, 2003), ideia hoje rejeitada pela ciência. A técnica ficou, mas o contexto em que ela nasceu merece um olhar crítico.

## Quando as duas histórias se encontram

Até aqui, havia um método (os mínimos quadrados) e um nome (regressão), mas nada ligava um ao outro. Três estatísticos mudaram isso:

- **Karl Pearson** deu base matemática rigorosa às ideias de Galton (Pearson, 1896; Stanton, 2001).
- **George Udny Yule** aproximou a regressão dos mínimos quadrados (Yule, 1897) e, dois anos depois, levou a técnica para as questões sociais. Ele investigou por que variava a parcela da população inglesa que dependia da assistência aos pobres (Yule, 1899), em um estudo hoje considerado um marco da estatística social (Plewis, 2018).
- **Ronald Fisher** uniu as duas tradições em 1922 e deu origem ao modelo moderno (Aldrich, 2005). Também estudou como os resultados variam de uma amostra para outra (Fisher, 1922), base dos testes de significância, tema que retomou em seu livro para pesquisadores (Fisher, 1925).

A linha do tempo resume o caminho:

| Ano  | Autor    | Contribuição                                     |
|------|----------|--------------------------------------------------|
| 1805 | Legendre | Publica o método dos mínimos quadrados           |
| 1809 | Gauss    | Publica o método e afirma utilizá-lo desde 1795  |
| 1875 | Galton   | Realiza o experimento com ervilhas-de-cheiro     |
| 1886 | Galton   | Mede a “regressão” na altura de pais e filhos    |
| 1896 | Pearson  | Formaliza a correlação e a regressão             |
| 1897 | Yule     | Aproxima a regressão dos mínimos quadrados       |
| 1899 | Yule     | Aplica a regressão múltipla a uma questão social |
| 1922 | Fisher   | Consolida o modelo moderno de regressão          |

## Na prática: horas de estudo e nota

Imagine cinco alunos que estudaram de 1 a 5 horas para uma prova. No gráfico, cada ponto é um aluno, e a linha azul é a reta de regressão (os dados são fictícios):

![Gráfico de dispersão com cinco alunos que estudaram de 1 a 5 horas e tiraram notas 4, 5, 5, 7 e 9. A reta de regressão parte de 2,4 e sobe 1,2 ponto a cada hora, e linhas tracejadas verticais mostram os erros: +0,4, +0,2, -1,0, -0,2 e +0,6.](index_files/figure-html/fig-reta-1.png)

Figura 1 - Horas de estudo, nota e reta de regressão (dados fictícios)

Fonte: elaborado pelo autor (2026).

A reta encontrada foi **Nota = 2,4 + 1,2 × horas**. Traduzindo:

- **2,4** é o ponto de partida, ou seja, a nota prevista para quem não estudou nada. Leia com cautela, pois ninguém no exemplo deixou de estudar;
- **1,2** é a inclinação: cada hora a mais de estudo está associada, em média, a 1,2 ponto a mais na nota;
- os **traços verticais** são os erros, isto é, tudo o que a reta não explica.

Em qualquer regressão com duas variáveis, a lógica é a mesma: Y = a + bX + erro.

E se alguém traçasse a reta “no olho”? Nota = 3 + 1 × horas, por exemplo, passa exatamente por três dos cinco pontos e parece ótima. Só que a soma dos seus erros ao quadrado é 2,00, contra 1,60 da reta de regressão. Nenhuma outra reta consegue um valor menor.

## Dois cuidados antes de sair usando

1.  **Associação não é causa.** A regressão mostra que duas coisas variam juntas, mas não prova, sozinha, que uma provoca a outra.
2.  **A reta não vale para tudo.** Com 10 horas de estudo, ela preveria nota 14,4 em uma prova que vale 10. Fora da faixa de dados observada, a previsão pode perder o sentido.

## Para fechar

A regressão linear não nasceu pronta nem teve um único inventor. O método veio dos astrônomos, o nome veio de Galton, e a versão atual passou pelas mãos de Pearson, Yule e Fisher.

Até a palavra mudou de sentido. Para Galton, “regressão” era a volta em direção à média. Hoje, é a forma de estimar como uma variável se relaciona com outra.

Da próxima vez que um programa entregar uma regressão em segundos, vale lembrar o que ele está fazendo: entre todas as retas possíveis, escolhe a que erra menos, no sentido dos quadrados dos erros.

> **NOTE:**
>
> Os exemplos deste blog utilizam ferramentas abertas desenvolvidas no grupo GECOMT, como o pacote [datacaged](../../../producao-tecnica/index.llms.md#datacaged), que dá acesso aos microdados do emprego formal. Para análises aplicadas à realidade de uma organização, como diagnósticos do mercado de trabalho, referências salariais ou previsões, veja a página de [Consultoria e parcerias](../../../parcerias/index.llms.md).

## Referências

ALDRICH, J. Fisher and regression. **Statistical Science**, v. 20, n. 4, p. 401-417, 2005. DOI: [10.1214/088342305000000331](https://doi.org/10.1214/088342305000000331).

FISHER, R. A. The goodness of fit of regression formulae, and the distribution of regression coefficients. **Journal of the Royal Statistical Society**, v. 85, n. 4, p. 597-612, 1922. DOI: [10.2307/2341124](https://doi.org/10.2307/2341124).

FISHER, R. A. **Statistical methods for research workers**. Edinburgh: Oliver & Boyd, 1925.

GALTON, F. Regression towards mediocrity in hereditary stature. **The Journal of the Anthropological Institute of Great Britain and Ireland**, v. 15, p. 246-263, 1886. Disponível em: <http://www.jstor.org/stable/2841583>. Acesso em: 17 dez. 2026.

GAUSS, C. F. **Theoria motus corporum coelestium in sectionibus conicis solem ambientium**. Hamburgi: Perthes et Besser, 1809.

LEGENDRE, A. M. **Nouvelles méthodes pour la détermination des orbites des comètes**. Paris: Firmin Didot, 1805.

O’CONNOR, J. J.; ROBERTSON, E. F. Francis Galton. *In*: UNIVERSITY OF ST ANDREWS. **MacTutor History of Mathematics Archive**. St Andrews, 2003. Disponível em: <https://mathshistory.st-andrews.ac.uk/Biographies/Galton/>. Acesso em: 17 dez. 2026.

PEARSON, K. Mathematical contributions to the theory of evolution. III. Regression, heredity, and panmixia. **Philosophical Transactions of the Royal Society of London. Series A**, v. 187, p. 253-318, 1896. DOI: [10.1098/rsta.1896.0007](https://doi.org/10.1098/rsta.1896.0007).

PLEWIS, I. Multiple regression, longitudinal data and welfare in the 19th century: reflections on Yule (1899). **Journal of the Royal Statistical Society. Series A**, v. 181, n. 2, p. 517-533, 2018. DOI: [10.1111/rssa.12272](https://doi.org/10.1111/rssa.12272).

STANTON, J. M. Galton, Pearson, and the peas: a brief history of linear regression for statistics instructors. **Journal of Statistics Education**, v. 9, n. 3, 2001. DOI: [10.1080/10691898.2001.11910537](https://doi.org/10.1080/10691898.2001.11910537).

STIGLER, S. M. Gauss and the invention of least squares. **The Annals of Statistics**, v. 9, n. 3, p. 465-474, 1981. Disponível em: <https://www.jstor.org/stable/2240811>. Acesso em: 17 dez. 2026.

TEETS, D.; WHITEHEAD, K. The discovery of Ceres: how Gauss became famous. **Mathematics Magazine**, v. 72, n. 2, p. 83-93, 1999. DOI: [10.1080/0025570X.1999.11996710](https://doi.org/10.1080/0025570X.1999.11996710).

YULE, G. U. On the theory of correlation. **Journal of the Royal Statistical Society**, v. 60, n. 4, p. 812-854, 1897. DOI: [10.2307/2979746](https://doi.org/10.2307/2979746).

YULE, G. U. An investigation into the causes of changes in pauperism in England, chiefly during the last two intercensal decades (Part I). **Journal of the Royal Statistical Society**, v. 62, n. 2, p. 249-295, 1899. DOI: [10.2307/2979889](https://doi.org/10.2307/2979889).

De volta ao topo

## Citação

Por favor, cite este trabalho como:

PRADO, Alexsandro. **Dos astros às ervilhas: como nasceu a regressão linear**. **Blog de Alexsandro Prado**, 17 dez. 2026. Disponível em: \<<https://alexsandroprado.site/blog/posts/origem-regressao-linear/>\>
