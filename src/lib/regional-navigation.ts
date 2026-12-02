export const regionalNavigation = [
  { to: "/clinica-de-recuperacao-em-araraquara", label: "Araraquara" },
  { to: "/clinica-de-recuperacao-em-sao-carlos-sp", label: "São Carlos" },
  { to: "/clinica-de-recuperacao-em-ribeirao-preto-sp", label: "Ribeirão Preto" },
  { to: "/clinica-de-recuperacao-em-rio-claro-sp", label: "Rio Claro" },
  { to: "/clinica-de-recuperacao-em-matao-sp", label: "Matão" },
  { to: "/clinica-de-recuperacao-em-franca-sp", label: "Franca" },
  { to: "/clinica-de-recuperacao-em-taquaritinga-sp", label: "Taquaritinga" },
  { to: "/clinica-de-recuperacao-em-ibitinga-sp", label: "Ibitinga" },
  { to: "/clinica-de-recuperacao-em-americo-brasiliense-sp", label: "Américo Brasiliense" },
  { to: "/clinica-de-recuperacao-em-bauru-sp", label: "Bauru" },
  { to: "/clinica-de-recuperacao-em-aracatuba-sp", label: "Araçatuba" },
  { to: "/clinica-de-recuperacao-em-sorocaba-sp", label: "Sorocaba" },
  { to: "/clinica-de-recuperacao-em-vargem-grande-paulista-sp", label: "Vargem Grande Paulista" },
] as const;

/** Central-region pages interlinked at the end of each local page; own units are marked explicitly. */
export const centralRegionNearby = [
  { to: "/clinica-de-recuperacao-em-ibate-sp", label: "Clínica de Recuperação em Ibaté SP", ownUnit: false },
  { to: "/clinica-de-recuperacao-em-americo-brasiliense-sp", label: "Clínica de Recuperação em Américo Brasiliense SP", ownUnit: false },
  { to: "/clinica-de-recuperacao-em-matao-sp", label: "Unidade Matão SP", ownUnit: true },
  { to: "/clinica-de-recuperacao-em-ibitinga-sp", label: "Clínica de Recuperação em Ibitinga SP", ownUnit: false },
  { to: "/clinica-de-recuperacao-em-taquaritinga-sp", label: "Clínica de Recuperação em Taquaritinga SP", ownUnit: false },
] as const;

export const centralRegionUnits = [
  { to: "/clinica-de-recuperacao-em-araraquara", label: "Clínica de Recuperação em Araraquara SP", ownUnit: true },
  { to: "/clinica-de-recuperacao-em-sao-carlos-sp", label: "Unidade Feminina São Carlos SP", ownUnit: true },
] as const;
