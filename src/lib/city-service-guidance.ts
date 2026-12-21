import type { ExpansionServiceKey, ExpansionSlug } from "./expansion-cities";
import type { RegionalServiceKey, RegionalServiceSlug } from "./regional-services";

type Faq = { question: string; answer: string };
type Guidance = { focus: string; paragraphs: [string, string] };
type ExpansionGuidance = Guidance & { faq: Faq };

/**
 * City- and service-specific editorial guidance. Facts are limited to declared units,
 * published road references and care boundaries; no local branch or result is implied.
 */
export const expansionServiceGuidance = {
  bauru: {
    involuntary: {
      focus: "documentos e avaliação antes do deslocamento",
      paragraphs: [
        "Em Bauru, a família pode reunir relatos de risco, tratamentos anteriores e documentos já disponíveis antes de programar a saída pela SP-225 e SP-255. Essa preparação ajuda na conversa, mas não substitui a autorização do médico responsável pela unidade habilitada.",
        "Não é preciso viajar até Araraquara apenas para entender a Lei 13.840/2019. O plantão explica o pedido familiar e o encaminhamento; em risco imediato, a urgência deve ser acionada em Bauru, sem esperar uma remoção interestadual ou regional.",
      ],
      faq: { question: "Quem sai de Bauru precisa levar um laudo pronto?", answer: "Não necessariamente. Documentos existentes podem ajudar, mas a internação involuntária depende de avaliação e autorização de médico registrado no CRM do estabelecimento habilitado que receberá a pessoa." },
    },
    voluntary: {
      focus: "consentimento e preparação da chegada",
      paragraphs: [
        "Para uma pessoa de Bauru que aceita ajuda, a conversa deve esclarecer voluntariedade, rotina, condições particulares e possibilidade de saída. A disponibilidade é consultada antes de a família organizar o trajeto até a unidade indicada.",
        "A família pode combinar quem acompanhará a chegada e como participará das visitas sem transformar a viagem em pressão. O percurso pela SP-225 e SP-255 é apenas uma referência; o destino e o horário precisam ser confirmados.",
      ],
      faq: { question: "A família de Bauru pode reservar uma vaga antes da pessoa aceitar?", answer: "Não. O acolhimento voluntário exige consentimento e avaliação. A conversa inicial esclarece condições e disponibilidade, mas não cria reserva nem admissão sem participação da pessoa." },
    },
    women: {
      focus: "acesso à unidade feminina e rede de apoio",
      paragraphs: [
        "Mulheres de Bauru são orientadas para a unidade feminina em São Carlos, sem usar a sede masculina de Araraquara como destino. O endereço de recepção e o horário são confirmados pelo canal oficial antes da viagem pela SP-310.",
        "Se houver filhos ou familiares sob cuidado da mulher, a rede de apoio em Bauru deve ser conversada antes do ingresso. Não se presume acolhimento de crianças nem disponibilidade; essas condições precisam ser esclarecidas individualmente.",
      ],
      faq: { question: "Uma mulher de Bauru deve viajar primeiro a Araraquara?", answer: "Não como regra. O acolhimento feminino é orientado para São Carlos. A equipe confirma endereço, disponibilidade e horário antes de qualquer deslocamento." },
    },
    rescue: {
      focus: "planejamento do transporte regional",
      paragraphs: [
        "Na remoção saindo de Bauru, origem, destino, acompanhantes e condições da pessoa entram no mesmo planejamento. A referência pela SP-225 e SP-255 não define horário de saída nem prazo de chegada.",
        "O transporte é agendado após avaliação e não substitui emergência. A família deve informar riscos e medicamentos conhecidos, sem tentar sedação, contenção ou condução coercitiva por conta própria.",
      ],
      faq: { question: "A remoção sai de Bauru assim que a família liga?", answer: "Não há saída automática. O plantão atende 24h para orientar, mas data, horário, destino e condições do transporte são confirmados após avaliação e conforme disponibilidade." },
    },
    insurance: {
      focus: "consulta à operadora antes de contratar",
      paragraphs: [
        "A família de Bauru pode consultar sua operadora antes de organizar a viagem, perguntando sobre internação médica, rede habilitada e eventual reembolso de acolhimento particular. Anote protocolo e peça os critérios por escrito.",
        "O deslocamento até Araraquara ou São Carlos não altera as regras do contrato. Documentos administrativos podem ser orientados pela Central, mas cobertura, autorização e reembolso continuam sendo decisões da operadora.",
      ],
      faq: { question: "Estar fora de Bauru muda o reembolso do plano?", answer: "A cidade de realização não garante nem elimina reembolso por si só. A operadora analisa contrato, rede, indicação e documentos; confirme os critérios antes de contratar." },
    },
    elderly: {
      focus: "segurança clínica e participação da família",
      paragraphs: [
        "Antes de tirar uma pessoa idosa de Bauru para avaliação de acolhimento, organize a lista de medicamentos, doenças acompanhadas, quedas e mudanças recentes de consciência. Essas informações ajudam a distinguir necessidades clínicas de apoio psicossocial.",
        "Confusão súbita, queda com impacto na cabeça ou sonolência intensa pedem avaliação de urgência na cidade. O transporte regional não deve atrasar esse cuidado, e medicamentos não devem ser suspensos pela família.",
      ],
      faq: { question: "Um idoso de Bauru pode viajar antes da avaliação de saúde?", answer: "Não é recomendado quando há sinais agudos ou instabilidade. A equipe precisa entender as condições de saúde; urgências devem ser atendidas localmente antes de qualquer transporte agendado." },
    },
    medication: {
      focus: "redução medicamentosa com responsabilidade médica",
      paragraphs: [
        "Quem mora em Bauru deve levar à avaliação receitas, caixas ou uma lista atualizada de ansiolíticos, remédios para dormir e analgésicos. Informe doses e horários conhecidos sem propor redução por conta própria.",
        "A viagem para acolhimento não é um método de desintoxicação. Quando há risco de abstinência, convulsão ou confusão, a prioridade é avaliação médica; a continuidade psicossocial é discutida depois da estabilização.",
      ],
      faq: { question: "É seguro parar os remédios antes de sair de Bauru?", answer: "Não. A interrupção de medicamentos controlados pode trazer riscos. Mantenha a orientação do prescritor e procure avaliação; não ajuste doses para preparar a viagem." },
    },
    alcohol: {
      focus: "riscos da abstinência e continuidade do cuidado",
      paragraphs: [
        "Famílias de Bauru devem relatar quantidade aproximada, frequência, tentativas anteriores de parar e sintomas observados. Manter trabalho ou compromissos não elimina a necessidade de avaliar os prejuízos do álcool.",
        "Tremores intensos, convulsão ou confusão exigem urgência em Bauru, não uma viagem agendada. Depois da avaliação médica, o acolhimento voluntário pode ser considerado para rotina, apoio e prevenção à recaída.",
      ],
      faq: { question: "A pessoa de Bauru deve parar de beber antes do acolhimento?", answer: "Não faça uma interrupção abrupta sem orientação quando há uso intenso ou sintomas de abstinência. Procure avaliação médica; o acolhimento não substitui esse cuidado." },
    },
    cocaine: {
      focus: "avaliação de riscos e planejamento do retorno",
      paragraphs: [
        "No contato a partir de Bauru, descreva episódios concretos de insônia, gastos, conflitos ou tentativas de interromper cocaína ou crack. Não é necessário chegar com diagnóstico ou provar cada suspeita.",
        "Dor no peito, convulsão ou agitação intensa exigem urgência local. Se houver acolhimento posterior, o plano precisa incluir apoio e situações de risco no retorno a Bauru, pois mudar de cidade não garante recuperação.",
      ],
      faq: { question: "Levar a pessoa de Bauru para outra cidade elimina a fissura?", answer: "Não. A mudança de ambiente pode reduzir algumas exposições, mas fissura e riscos continuam exigindo cuidado, apoio e planejamento de prevenção à recaída." },
    },
  },
  aracatuba: {
    involuntary: {
      focus: "separação entre unidade local e internação médica",
      paragraphs: [
        "Mesmo com a unidade própria informada em Araçatuba, a internação involuntária não é apresentada como serviço da unidade de acolhimento. A medida exige autorização médica e recebimento por estabelecimento de saúde habilitado.",
        "A família pode procurar a central 24h em Araçatuba para entender documentos e encaminhamento sem deslocamento inicial. Em risco imediato, o serviço público de urgência continua sendo a porta correta.",
      ],
      faq: { question: "A unidade própria de Araçatuba realiza internação involuntária?", answer: "Não é essa a modalidade anunciada. A unidade realiza acolhimento; internação involuntária depende de autorização médica e ocorre em estabelecimento de saúde habilitado, conforme a lei." },
    },
    voluntary: {
      focus: "avaliação e recepção na unidade informada",
      paragraphs: [
        "Para acolhimento voluntário em Araçatuba, a pessoa conhece a proposta, as alas separadas para homens e mulheres e as condições de convivência antes da admissão. O consentimento permanece necessário durante o cuidado.",
        "Atendimento e visitas são agendados pela central 24h. O endereço de rua não é publicado; a recepção e o horário devem ser combinados pelo (16) 99765-4579, sem apresentar a conversa como garantia de vaga.",
      ],
      faq: { question: "Como chegar à unidade de acolhimento em Araçatuba?", answer: "Atendimento e visitas são agendados com a central 24h pelo (16) 99765-4579. A equipe informa a recepção; não utilize endereços de outras cidades como destino." },
    },
    women: {
      focus: "ala feminina local e alternativa em São Carlos",
      paragraphs: [
        "A unidade informada em Araçatuba recebe mulheres em ala separada, após avaliação. A família deve confirmar compatibilidade, disponibilidade e condições de recepção antes de escolher entre essa unidade e a unidade feminina de São Carlos.",
        "A existência de uma ala feminina não significa atendimento hospitalar ou de emergência. Rotina, privacidade, visitas e necessidades clínicas são explicados individualmente, sem promessa de resultado.",
      ],
      faq: { question: "Toda mulher de Araçatuba é encaminhada a São Carlos?", answer: "Não. A unidade de Araçatuba tem ala feminina separada, conforme declaração institucional. São Carlos é outra opção; avaliação e disponibilidade orientam o destino." },
    },
    rescue: {
      focus: "origem e destino definidos com a coordenação",
      paragraphs: [
        "Em Araçatuba, a remoção pode ter como destino a unidade local ou outro serviço indicado, mas isso só é definido após avaliação. A família não deve presumir que toda remoção terminará na unidade própria.",
        "O plantão recebe a solicitação 24h e combina data, horário, veículo discreto e acompanhantes conforme disponibilidade. Emergências não aguardam esse agendamento e devem ser encaminhadas ao SAMU 192.",
      ],
      faq: { question: "A remoção em Araçatuba sempre termina na unidade local?", answer: "Não. O destino depende da avaliação, da modalidade de cuidado e da disponibilidade. Internação involuntária, quando indicada, ocorre em estabelecimento habilitado." },
    },
    insurance: {
      focus: "atendimento particular e análise do plano",
      paragraphs: [
        "A presença de unidade própria em Araçatuba não significa convênio com operadoras. Antes de contratar, a família deve consultar o plano sobre cobertura, rede e reembolso, guardando protocolos e respostas.",
        "A Central pode orientar sobre documentação administrativa, enquanto laudos e indicações clínicas pertencem aos profissionais responsáveis. Nenhuma disponibilidade ou valor deve ser associado a aprovação automática do plano.",
      ],
      faq: { question: "A unidade de Araçatuba é credenciada pelos planos citados?", answer: "Os nomes de operadoras no site são exemplos para consulta, não anúncio de credenciamento. Cobertura e reembolso precisam ser confirmados diretamente com cada plano." },
    },
    elderly: {
      focus: "compatibilidade do acolhimento com a saúde do idoso",
      paragraphs: [
        "Na avaliação em Araçatuba, informe mobilidade, medicamentos, doenças, quedas e alterações de memória da pessoa idosa. A unidade precisa verificar se o acolhimento é compatível, sem presumir programa específico para demência.",
        "A central ajuda a organizar visitas e participação familiar, mas sinais agudos devem ser avaliados antes da recepção. Não interrompa prescrições nem substitua cuidados médicos pela rotina terapêutica.",
      ],
      faq: { question: "A unidade de Araçatuba tem programa para demência?", answer: "Não há programa específico confirmado. A avaliação verifica compatibilidade e necessidades; condições clínicas que exigem outro serviço recebem encaminhamento adequado." },
    },
    youth: {
      focus: "idade, consentimento e serviço adequado",
      paragraphs: [
        "Famílias de Araçatuba devem informar a idade no primeiro contato. O acolhimento de menores de 18 anos não está confirmado; adolescentes são orientados para serviços habilitados, como a rede infantojuvenil.",
        "Para jovens adultos, a avaliação considera consentimento, saúde, vínculos e continuidade. Estar na mesma cidade da unidade não elimina essas etapas nem torna o acolhimento automático.",
      ],
      faq: { question: "Adolescentes podem ser acolhidos na unidade de Araçatuba?", answer: "Não há confirmação de acolhimento de menores de 18 anos. A família recebe orientação para procurar serviços habilitados e adequados à idade." },
    },
    medication: {
      focus: "avaliação de medicamentos antes da rotina terapêutica",
      paragraphs: [
        "Leve à conversa em Araçatuba a lista de medicamentos controlados, prescrições e sintomas de reduções anteriores. A equipe precisa conhecer o uso atual antes de discutir compatibilidade com o acolhimento.",
        "Não faça retirada brusca para iniciar o tratamento. Se houver necessidade de desintoxicação médica ou estabilização, ela é encaminhada ao serviço habilitado, com continuidade psicossocial avaliada posteriormente.",
      ],
      faq: { question: "A unidade de Araçatuba faz desintoxicação medicamentosa hospitalar?", answer: "Não se anuncia desintoxicação hospitalar na unidade de acolhimento. A redução é planejada por médico e necessidades clínicas são encaminhadas a estabelecimentos habilitados." },
    },
    alcohol: {
      focus: "avaliação local e prevenção à recaída",
      paragraphs: [
        "Quem procura a unidade de Araçatuba por dependência de álcool deve relatar padrão de consumo, sintomas de abstinência e tratamentos anteriores. A proximidade facilita a conversa, mas não substitui avaliação de risco.",
        "O acolhimento voluntário trabalha rotina, apoio psicológico, 12 Passos e prevenção à recaída. Convulsões, confusão ou risco à vida exigem urgência antes de qualquer admissão.",
      ],
      faq: { question: "Por estar em Araçatuba, a admissão por alcoolismo é imediata?", answer: "Não. Acolhimento depende de avaliação, consentimento e disponibilidade. Sinais de abstinência grave ou risco exigem atendimento de urgência, não admissão direta." },
    },
    cocaine: {
      focus: "cuidado voluntário e continuidade na região",
      paragraphs: [
        "A família de Araçatuba pode relatar mudanças de sono, gastos e comportamento sem esperar uma crise. A avaliação verifica se o acolhimento na unidade local é compatível ou se outro cuidado deve vir primeiro.",
        "O plano de prevenção à recaída considera vínculos e situações da própria região. Permanecer perto de casa não garante resultado, e dor no peito ou convulsão exige urgência.",
      ],
      faq: { question: "O tratamento para cocaína em Araçatuba dispensa avaliação psiquiátrica?", answer: "Não. A avaliação considera saúde mental, riscos e uso de outras substâncias. Necessidades clínicas são conduzidas pelos profissionais e serviços responsáveis." },
    },
    gambling: {
      focus: "proteção financeira e avaliação sem promessa de programa",
      paragraphs: [
        "Famílias de Araçatuba podem buscar orientação sobre apostas sem enviar senhas, extratos ou documentos bancários no primeiro contato. Comece relatando perda de controle, dívidas e impactos na convivência.",
        "Não há programa específico para apostas confirmado na unidade local. A avaliação define o cuidado adequado; risco de suicídio exige urgência, e apoio emocional não substitui assistência especializada.",
      ],
      faq: { question: "A unidade de Araçatuba tem programa exclusivo para apostas?", answer: "Não há programa específico confirmado. A orientação ajuda a avaliar a situação e buscar cuidado profissional, sem garantir internação ou resultado." },
    },
    dual: {
      focus: "estabilização e continuidade após a crise",
      paragraphs: [
        "Em Araçatuba, surto, tentativa de suicídio ou agressividade exigem avaliação de urgência antes de conversar sobre acolhimento. A unidade própria não é apresentada como hospital psiquiátrico.",
        "Depois da estabilização, profissionais avaliam como integrar uso de substâncias, saúde mental e apoio familiar. Informe prescrições e episódios anteriores; não suspenda medicamentos para facilitar a admissão.",
      ],
      faq: { question: "A unidade de Araçatuba recebe uma pessoa em surto com risco?", answer: "Risco imediato exige SAMU 192 ou serviço de urgência. A unidade de acolhimento não substitui hospital psiquiátrico nem atendimento de estabilização." },
    },
  },
  sorocaba: {
    involuntary: {
      focus: "decisão à distância e urgência no território",
      paragraphs: [
        "Uma família de Sorocaba pode entender os requisitos da internação involuntária por telefone antes de considerar a longa viagem ao interior. Relate riscos, histórico e recursos já tentados para orientar a avaliação.",
        "A distância até as unidades não deve postergar atendimento quando há perigo. Emergência é resolvida na rede local; somente depois se organiza encaminhamento habilitado, documentos e eventual transporte.",
      ],
      faq: { question: "A família precisa sair de Sorocaba para iniciar a orientação legal?", answer: "Não. A orientação inicial é remota. Avaliação, autorização médica e recebimento em unidade habilitada são etapas próprias e não devem atrasar urgências locais." },
    },
    voluntary: {
      focus: "escolha informada antes de uma viagem longa",
      paragraphs: [
        "Antes de sair de Sorocaba, a pessoa deve compreender rotina, regras, condições financeiras e voluntariedade do acolhimento. A família confirma destino e disponibilidade sem transformar a viagem em compromisso irreversível.",
        "Castello Branco, Bandeirantes e Washington Luís são referências de planejamento, não um itinerário garantido. Combinações sobre paradas, acompanhantes e chegada são feitas conforme o caso.",
      ],
      faq: { question: "É possível avaliar a proposta sem viajar de Sorocaba?", answer: "Sim. O primeiro contato esclarece proposta, consentimento, condições e disponibilidade. A viagem só é organizada depois das confirmações necessárias." },
    },
    women: {
      focus: "destino feminino e participação familiar à distância",
      paragraphs: [
        "Mulheres de Sorocaba são orientadas para a unidade feminina em São Carlos, não para a sede masculina de Araraquara. A recepção é confirmada antes de a família programar o deslocamento pela Washington Luís.",
        "Visitas e comunicação precisam considerar a distância e o plano de cuidado. A família pode combinar como participará sem prometer frequência ou viajar sem agendamento.",
      ],
      faq: { question: "Como a família de Sorocaba participa do acolhimento em São Carlos?", answer: "A participação é combinada com a equipe, com visitas agendadas e comunicação conforme o plano. A distância deve ser considerada sem presumir visitas diárias." },
    },
    rescue: {
      focus: "logística de longa distância sem prazo garantido",
      paragraphs: [
        "Para remoção desde Sorocaba, a coordenação avalia distância, paradas, acompanhantes, destino e condições clínicas antes de confirmar a viagem. O plantão 24h atende a orientação, não anuncia saída imediata.",
        "A família deve manter emergências na rede local e evitar condução forçada. Data, horário e forma de transporte são definidos com antecedência, sem prometer tempo de chegada.",
      ],
      faq: { question: "Qual é o prazo de uma remoção saindo de Sorocaba?", answer: "Não há prazo garantido. A viagem depende de avaliação, disponibilidade, destino e condições de segurança, com horário confirmado antes da saída." },
    },
    insurance: {
      focus: "documentos e custos antes do deslocamento",
      paragraphs: [
        "A família de Sorocaba pode resolver dúvidas de cobertura antes de arcar com transporte e acolhimento. Solicite ao plano critérios para internação médica, reembolso e documentação, com protocolo.",
        "Os custos e a logística de uma viagem longa não são automaticamente reembolsáveis. A Central orienta sobre documentos administrativos; a operadora decide conforme contrato e rede.",
      ],
      faq: { question: "O plano cobre o transporte desde Sorocaba?", answer: "Não há cobertura garantida. Transporte, acolhimento e internação médica têm condições diferentes; consulte a operadora e a coordenação antes de contratar." },
    },
    elderly: {
      focus: "avaliação prévia para evitar riscos na viagem",
      paragraphs: [
        "Antes de transportar um idoso de Sorocaba, informe mobilidade, medicações, doenças e episódios de confusão ou quedas. A distância torna ainda mais importante avaliar se a viagem é adequada.",
        "A família deve planejar acompanhamento e necessidades durante o percurso somente após orientação. Sinais agudos são atendidos localmente, e nenhum medicamento é suspenso para preparar o acolhimento.",
      ],
      faq: { question: "Idosos de Sorocaba precisam de avaliação antes da viagem?", answer: "Sim. Condições de saúde, mobilidade e medicamentos precisam ser conhecidas. Urgências são atendidas localmente e o transporte só é organizado quando adequado." },
    },
    youth: {
      focus: "rede adequada à idade e apoio à distância",
      paragraphs: [
        "Para adolescentes de Sorocaba, a família deve buscar serviços infantojuvenis habilitados, pois o acolhimento de menores não está confirmado. Uma viagem regional não deve ser o primeiro recurso.",
        "Jovens adultos podem ser avaliados para acolhimento voluntário, com consentimento e planejamento de vínculos, estudos ou trabalho. A família participa sem presumir que distância produza adesão.",
      ],
      faq: { question: "Vale levar um adolescente de Sorocaba para avaliação na unidade?", answer: "Não antes de confirmar a porta adequada. Menores são orientados para serviços habilitados infantojuvenis; o acolhimento de menores não está confirmado." },
    },
    medication: {
      focus: "histórico de uso e estabilização antes do transporte",
      paragraphs: [
        "A família de Sorocaba deve organizar receitas e informações sobre benzodiazepínicos, remédios para dormir ou opioides antes de discutir deslocamento. A redução não é feita pela distância nem pela mudança de rotina.",
        "Se houver risco de abstinência, a avaliação médica acontece antes da viagem. Somente após as condições clínicas estarem claras se discute acolhimento e prevenção à recaída.",
      ],
      faq: { question: "A viagem de Sorocaba pode começar durante uma abstinência de remédios?", answer: "Não conduza a pessoa com sintomas graves para uma viagem agendada. Procure avaliação médica local; convulsão ou confusão exigem urgência." },
    },
    alcohol: {
      focus: "cuidado médico antes do acolhimento regional",
      paragraphs: [
        "Em Sorocaba, quem convive com uso intenso de álcool deve procurar avaliação antes de programar uma viagem longa. Histórico de abstinência e outras substâncias precisa ser relatado.",
        "Depois da estabilização, o acolhimento voluntário pode apoiar rotina e prevenção à recaída. O plano deve prever acompanhamento e apoio quando a pessoa retornar a Sorocaba.",
      ],
      faq: { question: "O acolhimento fora de Sorocaba substitui a desintoxicação médica?", answer: "Não. Quando necessária, a desintoxicação é conduzida em serviço habilitado. O acolhimento psicossocial é outra etapa e não garante resultado." },
    },
    cocaine: {
      focus: "segurança na crise e vínculos no retorno",
      paragraphs: [
        "Famílias de Sorocaba podem iniciar orientação relatando padrão de uso e riscos sem organizar imediatamente uma viagem. Dor no peito, convulsão ou agitação intensa exigem urgência local.",
        "Se o acolhimento for indicado, a prevenção à recaída deve considerar relações e situações que permanecerão em Sorocaba. Afastamento geográfico não elimina fissura nem garante mudança.",
      ],
      faq: { question: "Sair de Sorocaba é suficiente para interromper o uso de crack?", answer: "Não. O cuidado depende de avaliação, adesão, apoio e prevenção à recaída. A distância, sozinha, não interrompe o consumo." },
    },
    gambling: {
      focus: "avaliação sem deslocamento ou exposição financeira",
      paragraphs: [
        "A orientação para apostas pode começar remotamente em Sorocaba, sem enviar senhas ou comprovantes. A família descreve dívidas, perda de controle e sofrimento para entender que avaliação procurar.",
        "Não há necessidade de viajar para confirmar que uma dívida não significa internação automática. Programa específico não está confirmado; risco de suicídio exige atendimento de urgência.",
      ],
      faq: { question: "É preciso viajar de Sorocaba para receber orientação sobre apostas?", answer: "Não. A conversa inicial é remota e ajuda a escolher a avaliação adequada. Não envie dados bancários nem presuma indicação de internação." },
    },
    dual: {
      focus: "urgência psiquiátrica local e cuidado posterior",
      paragraphs: [
        "Surto ou risco de suicídio em Sorocaba deve ser atendido na urgência local, sem aguardar transporte para outra cidade. A família deve informar medicamentos e uso de substâncias aos profissionais.",
        "Após a estabilização, a continuidade pode incluir avaliação psiquiátrica, cuidado territorial e, quando adequado, acolhimento voluntário. A unidade de acolhimento não funciona como hospital psiquiátrico.",
      ],
      faq: { question: "Em um surto em Sorocaba, devo chamar primeiro a remoção?", answer: "Não. Risco imediato exige SAMU 192 ou urgência local. O transporte agendado não é serviço de estabilização psiquiátrica." },
    },
  },
  "vargem-grande-paulista": {
    involuntary: {
      focus: "orientação regional antes do percurso pela Raposo Tavares",
      paragraphs: [
        "Famílias de Vargem Grande Paulista, Cotia e Granja Viana podem esclarecer a Lei 13.840/2019 remotamente antes de planejar a saída pela Raposo Tavares e pelo Rodoanel. A decisão médica não nasce da viagem.",
        "Riscos imediatos devem ser atendidos onde a pessoa está. O encaminhamento para unidade habilitada e as comunicações legais são responsabilidades dos serviços envolvidos, não uma tarefa improvisada pela família.",
      ],
      faq: { question: "Moradores de Cotia podem pedir a mesma orientação?", answer: "Sim. O plantão orienta famílias de Vargem Grande Paulista, Cotia e Granja Viana, sem implicar unidade nessas cidades nem substituir avaliação médica e urgência." },
    },
    voluntary: {
      focus: "consentimento e organização desde a Grande São Paulo",
      paragraphs: [
        "Quem considera acolhimento a partir de Vargem Grande Paulista deve conhecer a proposta e consentir antes do trajeto pelo Rodoanel. Familiares de Cotia e Granja Viana seguem a mesma orientação, sem filial local implícita.",
        "Destino, disponibilidade, paradas e chegada são combinados antes da saída. A pessoa pode esclarecer regras e possibilidade de saída do acolhimento voluntário sem compromisso criado pela primeira conversa.",
      ],
      faq: { question: "A conversa inicial já confirma acolhimento para alguém de Vargem Grande Paulista?", answer: "Não. Ela esclarece a proposta. Consentimento, avaliação, disponibilidade e condições de chegada precisam ser confirmados separadamente." },
    },
    women: {
      focus: "acolhimento feminino com destino confirmado",
      paragraphs: [
        "Mulheres de Vargem Grande Paulista, Cotia e Granja Viana são orientadas para a unidade feminina em São Carlos. Não há unidade feminina anunciada na região oeste da Grande São Paulo.",
        "Antes de usar Raposo Tavares e Rodoanel, confirme endereço de recepção, disponibilidade e horário. Visitas são agendadas e planejadas conforme a distância e o plano individual.",
      ],
      faq: { question: "Existe unidade feminina da Central em Cotia ou Granja Viana?", answer: "Não há unidade anunciada nessas localidades. Mulheres da região recebem orientação para a unidade feminina em São Carlos, após avaliação e confirmação." },
    },
    rescue: {
      focus: "transporte planejado a partir da região oeste",
      paragraphs: [
        "A remoção desde Vargem Grande Paulista considera origem, acesso pela Raposo Tavares ou Rodoanel, destino e condições da pessoa. Solicitações de Cotia e Granja Viana também exigem avaliação própria.",
        "O plantão funciona 24h para orientação e agendamento, mas não anuncia chegada imediata. Em risco à vida, o atendimento deve ocorrer no local, sem aguardar o transporte regional.",
      ],
      faq: { question: "A remoção atende Cotia e Granja Viana automaticamente?", answer: "A equipe recebe e avalia solicitações da região, mas cobertura, data e condições não são automáticas. Cada origem e destino são confirmados no agendamento." },
    },
    insurance: {
      focus: "custos regionais e limites do reembolso",
      paragraphs: [
        "Antes de contratar acolhimento fora de Vargem Grande Paulista, consulte o plano sobre cobertura e reembolso e peça os documentos exigidos. Transporte desde a Grande São Paulo não deve ser presumido como incluído.",
        "A família pode guardar protocolos e comparar as condições particulares com o que a operadora informar. Não há convênio anunciado nem aprovação garantida pela distância ou pela operadora escolhida.",
      ],
      faq: { question: "O reembolso inclui a remoção desde Vargem Grande Paulista?", answer: "Não é possível afirmar. A operadora deve esclarecer se há cobertura para cada serviço; a remoção e o acolhimento são particulares e não têm reembolso garantido." },
    },
    elderly: {
      focus: "planejamento clínico para um deslocamento mais longo",
      paragraphs: [
        "Ao avaliar um idoso de Vargem Grande Paulista, informe medicamentos, mobilidade, quedas e confusão antes de programar a saída pelo Rodoanel. Esses dados orientam a compatibilidade e a segurança do transporte.",
        "Familiares de Cotia e Granja Viana seguem o mesmo cuidado. Não suspenda remédios nem adie urgência para realizar a viagem; visitas posteriores também precisam ser combinadas.",
      ],
      faq: { question: "A família pode suspender remédios para o idoso viajar mais calmo?", answer: "Não. Sedar ou suspender medicamentos por conta própria pode agravar riscos. Qualquer conduta deve ser definida pelo profissional responsável." },
    },
    youth: {
      focus: "cuidado infantojuvenil e avaliação de jovens adultos",
      paragraphs: [
        "Para adolescentes de Vargem Grande Paulista e região, procure primeiro serviços habilitados para a idade. O acolhimento de menores não está confirmado e a distância não deve orientar a escolha.",
        "Jovens a partir de 18 anos podem ser avaliados para acolhimento voluntário, com conversa sobre consentimento, estudos, trabalho e rede de apoio na Grande São Paulo.",
      ],
      faq: { question: "Jovens de Cotia têm atendimento na mesma modalidade?", answer: "A orientação considera idade e necessidade. Menores são direcionados a serviços habilitados; adultos podem ser avaliados para acolhimento voluntário, sem garantia de vaga." },
    },
    medication: {
      focus: "planejamento médico antes da mudança de rotina",
      paragraphs: [
        "Quem usa medicamentos tarja preta em Vargem Grande Paulista deve reunir prescrições e relatos de reduções anteriores antes de pensar no percurso ao interior. A retirada é gradual quando indicada pelo médico.",
        "Não comece redução ou abstinência na véspera da viagem. A família de Cotia ou Granja Viana deve procurar avaliação local diante de convulsão, confusão ou risco.",
      ],
      faq: { question: "O acolhimento permite parar tarja preta sem acompanhamento?", answer: "Não. A retirada de medicamentos controlados exige planejamento médico. O acolhimento psicossocial não substitui avaliação nem desintoxicação em serviço habilitado." },
    },
    alcohol: {
      focus: "risco de abstinência e apoio após o retorno",
      paragraphs: [
        "Famílias da região oeste da Grande São Paulo devem informar padrão de consumo e sintomas de abstinência antes de organizar acolhimento. Uso intenso pode exigir avaliação médica antes da viagem.",
        "O plano de prevenção à recaída precisa considerar o retorno a Vargem Grande Paulista, Cotia ou Granja Viana. A rotina na unidade não elimina situações de risco do cotidiano.",
      ],
      faq: { question: "Como planejar o retorno depois do acolhimento por alcoolismo?", answer: "Converse sobre acompanhamento, rede de apoio, responsabilidades e situações associadas ao consumo na cidade de origem. Não há prazo ou resultado garantido." },
    },
    cocaine: {
      focus: "avaliação sem julgamento e continuidade regional",
      paragraphs: [
        "O primeiro contato a partir de Vargem Grande Paulista pode descrever insônia, gastos, conflitos e tentativas de parar, sem exigir diagnóstico. A mesma escuta vale para famílias das cidades vizinhas atendidas pela orientação.",
        "Crises clínicas são atendidas localmente. Quando o acolhimento é adequado, o cuidado inclui prevenção à recaída e vínculos com a região, sem prometer que a distância eliminará a fissura.",
      ],
      faq: { question: "A remoção para fora da Grande São Paulo resolve a fissura?", answer: "Não. Transporte e mudança de ambiente não eliminam a fissura. Avaliação, cuidado continuado e prevenção à recaída continuam necessários." },
    },
    gambling: {
      focus: "limites financeiros e cuidado sem internação automática",
      paragraphs: [
        "Famílias de Vargem Grande Paulista podem combinar proteção de contas e limites sem humilhação enquanto buscam avaliação para apostas. Não envie senhas ou extratos no contato inicial.",
        "Não há programa específico confirmado nem necessidade de deslocamento para entender as opções. Dívidas não indicam internação por si sós; risco de suicídio exige urgência.",
      ],
      faq: { question: "Pagar todas as dívidas ajuda a interromper as apostas?", answer: "Quitar dívidas sem um plano pode não interromper o comportamento. Busque avaliação e orientação antes de novos empréstimos ou decisões financeiras." },
    },
    dual: {
      focus: "crise atendida no local e plano de continuidade",
      paragraphs: [
        "Surto ou tentativa de suicídio em Vargem Grande Paulista, Cotia ou Granja Viana exige urgência local, não remoção agendada. Leve informações sobre medicamentos e substâncias aos profissionais.",
        "Depois da crise, a família pode avaliar acompanhamento psiquiátrico e acolhimento voluntário quando indicado. O Rodoanel e a distância não devem entrar na decisão antes da segurança clínica.",
      ],
      faq: { question: "Quando o acolhimento pode ser discutido depois de um surto?", answer: "Somente após avaliação e estabilização pelos serviços responsáveis. A indicação considera riscos e necessidades; a unidade de acolhimento não substitui hospital psiquiátrico." },
    },
  },
} satisfies Record<ExpansionSlug, Partial<Record<ExpansionServiceKey, ExpansionGuidance>>>;

export function getExpansionServiceGuidance(slug: ExpansionSlug, key: ExpansionServiceKey): ExpansionGuidance {
  const cityGuidance: Partial<Record<ExpansionServiceKey, ExpansionGuidance>> = expansionServiceGuidance[slug];
  const guidance = cityGuidance[key];
  if (!guidance) throw new Error(`Orientação local indisponível para ${slug}/${key}`);
  return guidance;
}

export const regionalServiceGuidance = {
  ibate: {
    involuntary: { focus: "escolha do serviço entre duas cidades vizinhas", paragraphs: [
      "Em Ibaté, a proximidade de Araraquara e São Carlos facilita a orientação sobre continuidade, mas não altera os requisitos da internação involuntária. A autorização médica e a unidade habilitada continuam obrigatórias.",
      "A família pode iniciar a conversa sem atravessar a SP-310 e deve usar a urgência local quando houver risco. Depois da fase médica, o acolhimento voluntário é avaliado conforme gênero, consentimento e disponibilidade.",
    ] },
    rescue: { focus: "remoção planejada no corredor da SP-310", paragraphs: [
      "Para remoção em Ibaté, informe o ponto de origem e o destino pretendido antes de combinar o transporte pela SP-310. Estar entre Araraquara e São Carlos não elimina avaliação nem garante saída imediata.",
      "A equipe confirma data, horário e acompanhantes conforme o caso. Não tente contenção ou sedação e não use a proximidade das unidades como motivo para adiar o SAMU 192 em emergência.",
    ] },
    women: { focus: "proximidade de São Carlos com recepção agendada", paragraphs: [
      "Para mulheres de Ibaté, São Carlos é a referência de acolhimento feminino, enquanto Araraquara atende homens. O endereço de recepção deve ser confirmado antes de percorrer a SP-310.",
      "A proximidade pode ajudar nas visitas agendadas e na participação familiar, sem garantir vaga ou resultado. Condições de saúde e rede de apoio em Ibaté continuam fazendo parte da avaliação.",
    ] },
  },
  ibitinga: {
    involuntary: { focus: "preparação familiar antes da conexão pela SP-331", paragraphs: [
      "Famílias de Ibitinga podem reunir histórico, riscos e documentos antes de planejar a SP-331 e a conexão com a SP-310. O pedido familiar é uma etapa; a indicação e a autorização pertencem ao médico responsável.",
      "A distância até a unidade receptora não deve atrasar urgências. A orientação inicial ocorre remotamente e o estabelecimento habilitado responde pelas comunicações legais e pelas condutas de internação.",
    ] },
    rescue: { focus: "distância, paradas e destino combinados", paragraphs: [
      "Na remoção desde Ibitinga, a coordenação considera a SP-331, o destino e as necessidades da pessoa antes de confirmar o transporte. O horário da orientação 24h não equivale a execução imediata da viagem.",
      "Paradas, acompanhantes e documentos são definidos no planejamento. Emergência deve ser atendida em Ibitinga, sem esperar a chegada da equipe ou tentar condução forçada pela família.",
    ] },
    women: { focus: "visitas e vínculos apesar da maior distância", paragraphs: [
      "O acesso de Ibitinga à unidade feminina em São Carlos costuma passar pela região de Araraquara, mas o itinerário deve ser conferido. Confirme a recepção e a disponibilidade antes de sair.",
      "Como a viagem é mais longa, combine visitas com antecedência e converse sobre outras formas de participação familiar. O plano deve manter vínculos e continuidade em Ibitinga sem frequência garantida.",
    ] },
  },
  taquaritinga: {
    involuntary: { focus: "direitos e avaliação antes da saída pela SP-333", paragraphs: [
      "Em Taquaritinga, a família pode entender a diferença entre pedido, autorização médica e internação antes de organizar a SP-333 e a SP-310. Recusa de ajuda não autoriza transporte coercitivo informal.",
      "O estabelecimento habilitado responde pela avaliação e pelas comunicações legais. Se houver risco imediato, procure urgência local; a Central orienta os próximos passos sem substituir esse atendimento.",
    ] },
    rescue: { focus: "abordagem segura e trajeto confirmado", paragraphs: [
      "A remoção em Taquaritinga começa com relato de riscos e definição do destino, não com a simples escolha da SP-333. A abordagem prioriza diálogo e segurança, sem contenção improvisada.",
      "A equipe combina data, horário e acompanhantes após avaliação. O trajeto até Araraquara, São Carlos ou serviço habilitado só é confirmado quando a modalidade de cuidado está definida.",
    ] },
    women: { focus: "rede familiar antes da viagem a São Carlos", paragraphs: [
      "Mulheres de Taquaritinga são orientadas para São Carlos, com acesso de referência pela SP-333 e SP-310. Antes da saída, confirme endereço de recepção, disponibilidade e condições do acolhimento voluntário.",
      "Quando há filhos ou dependentes, organize a rede de apoio sem presumir acolhimento de crianças. Visitas são agendadas e a continuidade do cuidado deve manter os vínculos em Taquaritinga.",
    ] },
  },
  jaboticabal: {
    involuntary: { focus: "responsabilidades legais antes da SP-326", paragraphs: [
      "A família de Jaboticabal pode esclarecer o pedido e as comunicações legais antes de seguir pela SP-326 até a SP-310. Internação e alta são comunicadas pelo estabelecimento habilitado, não pela Central ou pela família.",
      "A autorização médica continua indispensável e a urgência local tem prioridade. O plantão orienta documentos e continuidade sem prometer recebimento ou prazo de avaliação.",
    ] },
    rescue: { focus: "horário seguro para o percurso regional", paragraphs: [
      "Solicitações de remoção em Jaboticabal são recebidas 24h, mas a saída é agendada conforme segurança, destino e disponibilidade. A referência pela SP-326 não determina um horário fixo.",
      "Antes da viagem, confirme quem acompanha, documentos e condições da pessoa. Risco à vida deve ser encaminhado à urgência local, sem aguardar o transporte regional.",
    ] },
    women: { focus: "avaliação de compatibilidade antes de São Carlos", paragraphs: [
      "Para mulheres de Jaboticabal, o acolhimento feminino em São Carlos depende de avaliação de compatibilidade e disponibilidade. A SP-326 e a SP-310 são referências, não garantia de itinerário ou recepção imediata.",
      "Relate uso de álcool, outras substâncias, medicamentos e sintomas de abstinência. Crises e necessidades médicas são avaliadas antes do acolhimento voluntário, com visitas combinadas posteriormente.",
    ] },
  },
  itapolis: {
    involuntary: { focus: "documentos existentes e médico do estabelecimento receptor", paragraphs: [
      "Quem procura orientação em Itápolis pode apresentar documentos que já possui sem buscar um laudo novo apenas para iniciar a conversa. A autorização é dada pelo médico responsável no estabelecimento habilitado.",
      "O planejamento pela SP-317, SP-333 e SP-310 ocorre depois das definições de cuidado. Em risco, utilize a urgência local; a família não deve conduzir a pessoa por conta própria.",
    ] },
    rescue: { focus: "destino definido antes do percurso pela SP-317", paragraphs: [
      "A remoção desde Itápolis não tem Araraquara como destino automático. A coordenação avalia se o encaminhamento é para acolhimento masculino, unidade feminina ou estabelecimento médico habilitado.",
      "Somente depois se confirma o percurso que usa SP-317, SP-333 e SP-310 como referência. Data, horário e custos são esclarecidos antes, sem previsão de chegada garantida.",
    ] },
    women: { focus: "destino feminino sem filial em Itápolis", paragraphs: [
      "Não há unidade feminina da instituição anunciada em Itápolis. Mulheres recebem orientação para São Carlos, com confirmação do endereço de recepção antes da viagem pelas rodovias regionais.",
      "A família pode tirar dúvidas remotamente sobre rotina, visitas e rede de apoio. Acolhimento voluntário depende de consentimento, avaliação e vaga; proximidade regional não garante admissão.",
    ] },
  },
  descalvado: {
    involuntary: { focus: "participação familiar e avaliação habilitada", paragraphs: [
      "A família de Descalvado pode contribuir com histórico e informações sem precisar decidir a modalidade. A avaliação e a autorização médica ocorrem no serviço habilitado, antes de qualquer internação involuntária.",
      "A SP-215 e a SP-310 entram no planejamento somente depois das orientações iniciais. Em risco imediato, procure urgência no território; transporte agendado não é atendimento clínico de emergência.",
    ] },
    rescue: { focus: "escolha do destino no eixo da SP-215", paragraphs: [
      "Para remoção em Descalvado, São Carlos pode estar no caminho até Araraquara, mas isso não define o destino. A equipe confirma a unidade adequada antes de programar o deslocamento pela SP-215.",
      "A família informa condições, riscos e acompanhantes e recebe data e horário combinados. Não há saída automática nem promessa de tempo de viagem, e emergências seguem para o SAMU 192.",
    ] },
    women: { focus: "participação familiar facilitada pela SP-215", paragraphs: [
      "A ligação pela SP-215 entre Descalvado e São Carlos pode facilitar o planejamento de visitas à unidade feminina. A recepção e o endereço são confirmados antes da primeira viagem.",
      "A proximidade relativa não garante vaga nem resultado. A família combina visitas e continuidade em Descalvado conforme o plano, respeitando consentimento e privacidade.",
    ] },
  },
  "porto-ferreira": {
    involuntary: { focus: "alternativas de cuidado antes da medida excepcional", paragraphs: [
      "Famílias de Porto Ferreira podem conversar sobre recursos já tentados antes de considerar internação involuntária. A lei reserva a medida para situações em que outros cuidados não são suficientes, com autorização médica.",
      "O trajeto pela SP-215 e SP-310 não é o primeiro passo quando há crise. A urgência local avalia riscos; depois, a orientação ajuda a organizar encaminhamento e continuidade.",
    ] },
    rescue: { focus: "custos e condições antes da viagem pela SP-215", paragraphs: [
      "Na remoção desde Porto Ferreira, distância, equipe, destino e condições do caso influenciam a organização e o valor. Essas informações são apresentadas antes do agendamento, sem cobertura de plano garantida.",
      "A SP-215 e a conexão com a SP-310 são referências de percurso, não compromisso de horário. Não improvise contenção e procure urgência local diante de risco à vida.",
    ] },
    women: { focus: "acolhimento voluntário sem atendimento de crise", paragraphs: [
      "Mulheres de Porto Ferreira são orientadas para a unidade feminina em São Carlos após avaliação. A referência pela SP-215 passa pela região de Descalvado, mas o trajeto deve ser conferido antes da saída.",
      "Crise com risco exige urgência local, não viagem direta à unidade. Depois da avaliação, consentimento, disponibilidade, visitas e apoio familiar são combinados sem promessa de resultado.",
    ] },
  },
} satisfies Record<RegionalServiceSlug, Record<RegionalServiceKey, Guidance>>;
