Os produtos a seguir foram desenvolvidos no âmbito das pesquisas do grupo [GECOMT](https://gecomt.github.io/) e têm por objetivo reduzir o custo de acesso a dados públicos brasileiros, favorecendo a reprodutibilidade dos estudos empíricos. Cada item indica o tipo de produção técnica e tecnológica correspondente, segundo a classificação adotada pela CAPES para a área de Administração Pública e de Empresas, Ciências Contábeis e Turismo.

## Software e aplicativos

![Logo hexagonal do pacote datacaged](../images/hex/datacaged.png)

INPIBR512026012272-4CRANv0.2.3licençaMIT[DOI10.32614/CRAN.package.datacaged](https://doi.org/10.32614/CRAN.package.datacaged)

Software/AplicativoAbrangência nacionalRegistro no INPI

### datacaged

Ferramentas para baixar, ler e armazenar os microdados do Cadastro Geral de Empregados e Desempregados (CAGED) em um banco local DuckDB, com suporte ao CAGED antigo (1992 a 2019), ao Novo CAGED (2020 em diante) e aos arquivos de ajustes. É também a base do [Painel do Mercado de Trabalho](#painel-gecomt) do GECOMT. O programa possui registro concedido pelo Instituto Nacional da Propriedade Industrial (INPI), nos termos da Lei nº 9.609/1998 (processo BR512026012272-4, certificado expedido em 15/12/2026), com titularidade da UFERSA e validade de 50 anos.

``` r
install.packages("datacaged")
```

[ Repositório](https://github.com/gecomt/datacaged) [ Página no CRAN](https://CRAN.R-project.org/package=datacaged) [ Tutorial no blog](../blog/posts/datacaged-tutorial/index.llms.md)

![Logo hexagonal do pacote datarais](../images/hex/datarais.png)

GitHubv0.1.0statusem desenvolvimentolicençaMIT

Software/AplicativoAbrangência nacional

### datarais

Acesso aos microdados da Relação Anual de Informações Sociais (RAIS), com vínculos de emprego e estabelecimentos de 1985 a 2025, armazenados em DuckDB. Os nomes de colunas são padronizados entre os diferentes leiautes históricos.

``` r
# install.packages("pak")
pak::pak("gecomt/datarais")
```

[ Repositório](https://github.com/gecomt/datarais)

![Logo hexagonal do pacote cntdd (contabiliDados)](../images/hex/cntdd.svg)

INPIBR512024004498-1GitHubv1.0.0funções50+licençaMIT

Software/AplicativoRegistro no INPI

### cntdd

Pacote R do projeto contabiliDados (UFERSA), em coautoria com Kléber Formiga Miranda e Yuri Gomes Paiva Azevedo, com mais de 50 funções para pesquisa e ensino em contabilidade e finanças: (i) indicadores econômico-financeiros, com análise Dupont, modelo Fleuriet e efeito tesoura; (ii) testes estatísticos; (iii) utilitários para CNPJ, deflação de contas e séries do Banco Central; e (iv) bases de referência, como o cadastro CVM/B3 e o ISE B3. Registro concedido pelo INPI, com titularidade da UFERSA.

``` r
# install.packages("remotes")
remotes::install_github("contabilidados/cntdd")
```

[ Repositório](https://github.com/contabilidados/cntdd) [ Documentação](https://contabilidados.com.br/cntdd/)

![Logo hexagonal do pacote contabilidados](../images/hex/contabilidados.png)

CRANv0.1.4licençaGPL-3[DOI10.32614/CRAN.package.contabilidados](https://doi.org/10.32614/CRAN.package.contabilidados)

Software/AplicativoAbrangência nacional

### contabilidados

Pacote R do projeto contabiliDados (UFERSA), publicado no CRAN em novembro de 2026, em coautoria com Kléber Formiga Miranda (mantenedor) e Yuri Gomes Paiva Azevedo. A partir de uma única base de dados contábeis, o pacote gera múltiplas análises financeiras: (i) indicadores de liquidez, rentabilidade, atividade e estrutura de capital; (ii) medidas de desempenho; e (iii) custo de capital, com nomes de colunas personalizáveis. Os indicadores seguem a literatura de análise de demonstrações contábeis, como Penman (2013). A contribuição do autor inclui a função de consulta de dados cadastrais por CNPJ (`cntdd_consultaCNPJ`), além da revisão do pacote.

``` r
install.packages("contabilidados")
```

[ Página no CRAN](https://CRAN.R-project.org/package=contabilidados)

[![Tela inicial do Painel do Mercado de Trabalho do GECOMT, com taxa de desocupação, pessoas ocupadas e saldo de empregos formais](../images/painel-gecomt.webp)](https://gecomt.github.io/dashboard/)

atualizaçãosemanalfontesPNAD Contínua · Novo CAGED · RAISfeito comQuarto · R

Software/AplicativoAbrangência nacional

### Painel do Mercado de Trabalho

Painel interativo do grupo GECOMT com indicadores do mercado de trabalho brasileiro e dos profissionais contábeis, organizado em quatro seções: (i) visão geral, com taxa de desocupação, pessoas ocupadas e saldo de empregos formais; (ii) PNAD Contínua, com indicadores, posição na ocupação, grupamentos de atividade e rendimentos; (iii) Novo CAGED, com movimentações por unidade da federação e setor; e (iv) profissionais contábeis, com dados do Novo CAGED e da RAIS. Os dados são atualizados automaticamente toda semana a partir do pacote `datacaged` e da API do SIDRA/IBGE.

[ Acessar o painel](https://gecomt.github.io/dashboard/) [ Repositório](https://github.com/gecomt/gecomt.github.io/tree/main/dashboard)

## Bases de dados técnico-científicas

dadosCC BY 4.0códigoMITcobertura2010 a 2026

Base de dados técnico-científicaAbrangência nacional

### Segmentos de listagem da B3 por companhia (2010 a 2026)

Painel anual do segmento de listagem (Básico/Tradicional, Nível 1, Nível 2, Novo Mercado, Bovespa Mais e Bovespa Mais Nível 2) de cada companhia aberta brasileira, construído a partir do Formulário Cadastral (FCA) da Comissão de Valores Mobiliários (CVM) e conferido com documentos do sistema IPE. São 5.904 observações de 602 companhias, com arquivos para R, Stata, CSV e Excel e a metodologia detalhada.

[ Repositório](https://github.com/alexsandroprado/segmentos-b3) [ Apresentação no blog](../blog/posts/segmentos-b3/index.llms.md)

fonteMTEformato7z por competência

Base de dados técnico-científicaAbrangência nacional

### Microdados do CAGED e da RAIS no Hugging Face

Espelhos dos arquivos públicos do CAGED e da RAIS, organizados por período, que servem de fonte para os pacotes `datacaged` e `datarais`.

[ CAGED](https://huggingface.co/datasets/alexsandroprado/caged) [ RAIS](https://huggingface.co/datasets/alexsandroprado/rais)

## Cursos e eventos

Cursos de curta duração e eventos voltados à formação profissional, como o curso de análise de dados com Economatica e R e o Workshop de Coleta de Dados no Economatica, estão reunidos na página de [Extensão](../extensao/index.llms.md).

> **NOTE:**
>
> O enquadramento segue os tipos de produção técnica e tecnológica definidos pelo Grupo de Trabalho de Produção Técnica da CAPES e valorizados pela área de Administração Pública e de Empresas, Ciências Contábeis e Turismo. Para fins de avaliação, a produção é registrada no Currículo Lattes e informada pelo programa de pós-graduação na Plataforma Sucupira; esta página reúne a descrição e os links de comprovação pública de cada produto.

De volta ao topo
