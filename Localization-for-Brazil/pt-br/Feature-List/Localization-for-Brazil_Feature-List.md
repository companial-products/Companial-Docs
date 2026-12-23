# Lista de funcionalidades

Localização Companial para o Brasil\
desenvolvida pela Arquiconsult

Microsoft Dynamics 365 Business Central

<figure>

![A blue and black logo Description automatically generated](./images/Localization-for-Brazil_Feature-List/image1.png)

</figure>

companial.com

A Localização para o Brasil da Companial, desenvolvida pela Arquiconsult, amplia o Microsoft Dynamics 365 Business Central com processos brasileiros para dados empresariais, área fiscal, tributária, documentos eletrônicos e rotinas financeiras de apoio. Destina-se a organizações que operam filiais no Brasil e às equipes financeira, fiscal, comercial e de compras responsáveis por esses processos. Esta lista descreve as funcionalidades encontradas na versão do código-fonte analisada. A habilitação em ambiente de produção, o empacotamento ou a distribuição, a disponibilidade de serviços externos, a ´cobertura de provedores e municípios e a conformidade legal não foram verificados de forma independente.

| Área | Funcionalidade | Descrição |
| --- | --- | --- |
| Dados da empresa e de parceiros | Dados cadastrais de filiais | Armazena informações de filiais brasileiras, incluindo CNPJ e dados de inscrição estadual ou municipal. Esses registros fornecem dados específicos de cada filial para os processos de documentos fiscais e tributação. |
| Dados da empresa e de parceiros | Identificadores fiscais de clientes e fornecedores | Mantém identificadores tributários brasileiros e dados de inscrição fiscal nos registros de clientes e fornecedores. Essas informações dão suporte ao processamento localizado de documentos fiscais e tributos. |
| Dados da empresa e de parceiros | Consulta de CNPJ | Permite consultar informações cadastrais de CNPJ nos processos de clientes ou fornecedores por meio de um serviço externo configurado. Os resultados e a disponibilidade do serviço dependem desse provedor, que não foi testado. |
| Configuração fiscal e tributária | Classificações brasileiras de produtos | Mantém dados de classificação de itens específicos do Brasil, como NCM, CEST, ANP e códigos de origem. Os valores podem ser utilizados nos processos de documentos fiscais e tributação, quando configurados. |
| Configuração fiscal e tributária | Configuração de operações fiscais e tributos | Fornece configurações para tipos de documentos fiscais, CFOP e códigos de operação, áreas tributárias, jurisdições, matrizes e exceções. Essas configurações determinam como as transações fiscais localizadas são processadas. |
| Configuração fiscal e tributária | Cálculo e retenção de tributos brasileiros | Calcula valores tributários configurados para documentos de venda, compra e fiscais, incluindo ICMS, ICMS-ST, DIFAL, IPI, PIS, COFINS e ISS, com categorias de retenção. Os resultados dependem das classificações, operações e configurações tributárias mantidas. |
| Configuração fiscal e tributária | Configuração e cálculo da Reforma Tributária (IBS/CBS) | Mantém classificações, vínculos e alíquotas de IBS/CBS com vigência por data e aplica os percentuais configurados às linhas tributárias. Esta descrição refere-se à funcionalidade do código-fonte e não certifica conformidade legal. |
| Configuração fiscal e tributária | Processamento de documentos fiscais | Cria e gerencia documentos fiscais localizados para processos de venda, compra e transferência, com tributos por linha, validação, visualização prévia e fluxos de contabilização. Os registros fiscais também oferecem suporte a referências de documentos relacionados e encargos. |
| Configuração fiscal e tributária | Guias de pagamento de tributos e DARF | Cria e gerencia registros de guias de pagamento de tributos e fornece a emissão de relatório DARF com base nos lançamentos tributários configurados. O código-fonte não comprova transmissão eletrônica nem certificação legal. |
| Configuração fiscal e tributária | Créditos sobre depreciação de ativos imobilizados | Calcula créditos configurados de PIS/COFINS associados à depreciação de ativos imobilizados e cria lançamentos de crédito vinculados durante a contabilização. O código analisado oferece suporte a esses créditos, mas não comprova um processamento mais amplo de CIAP. |
| Documentos fiscais eletrônicos | Emissão e ciclo de vida da NF-e | Fornece geração de XML da NF-e, transmissão por webservice e operações de consulta de status, além de cancelamento, carta de correção e ações relacionadas à emissão do DANFE. As operações exigem configuração adequada da empresa, do certificado e do provedor. As credenciais e os serviços em ambiente de produção não foram testados. |
| Documentos fiscais eletrônicos | Manifestação do destinatário da NF-e | Permite consultar e baixar dados de NF-e de fornecedores, acompanhar o status da manifestação do destinatário e reconciliar documentos relacionados. A disponibilidade dos serviços externos e as respostas das autoridades não foram testadas. |
| Documentos fiscais eletrônicos | Processamento de XML da Declaração de Importação | Importa o XML da Declaração de Importação (DI) brasileira e permite criar o documento de compra correspondente. Não se afirma cobertura de todas as origens ou layouts de DI. |
| Documentos fiscais eletrônicos | Lotes de notas fiscais de serviço eletrônicas (NFS-e) | Permite preparar lotes de RPS de NFS-e e realizar o processamento implementado por webservice ou arquivo de texto, com consultas de status e cancelamento quando compatível. Os municípios disponíveis e o comportamento específico de cada provedor não foram determinados. Arquivos de layout municipal inacabados foram excluídos. |
| Documentos fiscais eletrônicos | Cálculos de FCI e gerenciamento de arquivos | Calcula e atualiza dados de itens relacionados à FCI e fornece rotinas associadas de gerenciamento de arquivos e relatórios. Os cálculos dependem dos dados de origem configurados. |
| Contabilidade e relatórios | Relatórios contábeis brasileiros | Fornece versões dos relatórios Livro Diário, Razão Analítico e Balancete. Esses relatórios não são apresentados como livros eletrônicos oficiais certificados nem como obrigações fiscais. |
| Financeiro | Parcelas de vendas e compras | Calcula os valores e vencimentos das parcelas com base nas condições de pagamento e oferece suporte a planos de parcelamento para documentos de venda e compra. Essa funcionalidade amplia o processamento de documentos e pagamentos, mas não implica capacidade de remessa bancária. |
| Financeiro | Importação de extrato bancário OFX | Permite importar arquivos de extrato no formato OFX nas conciliações bancárias do Business Central. A compatibilidade com todas as variações de OFX dos bancos não foi determinada. |
| Financeiro | Dados bancários brasileiros e dados de destinatários PIX | Armazena dígitos verificadores de agência e conta bancária brasileiras, além do tipo de transferência PIX e da chave PIX, nos registros bancários de fornecedores e colaboradores. Essas informações são apenas dados do beneficiário. Não se afirma a existência de geração CNAB ponta a ponta nem de liquidação PIX. |
| Compras e fluxos de trabalho | Solicitações de compra e cotações de fornecedores | Fornece cabeçalhos e linhas de solicitação de compra, fluxos de cotação de fornecedores e relatórios de economia obtida nas cotações. A integração com aprovações depende da configuração do fluxo de trabalho. |
| Compras e fluxos de trabalho | Fluxos de aprovação | Fornece configuração e processamento de solicitações de aprovação para documentos compatíveis de compra, venda e transferência e para fluxos de diários. Os tipos de documentos disponíveis e as rotas de aprovação dependem da configuração. A disponibilidade, em ambiente de produção, da integração externa com o Fênix Flow não foi testada. |
| Comunicação de documentos | Fila de e-mails de documentos | Coloca e-mails relacionados a documentos em fila, com gerenciamento de destinatários, cópias e anexos, e acompanha os status pendente, enviado, erro ou cancelado. O processamento depende dos serviços de e-mail e da fila de tarefas configurados no Business Central. |
