const needs = [
  {
    id: 1,
    nome: "Cestas básicas",
    categoria: "Alimentos",
    quantidade: 24,
    doado: 8,
    prioridade: "urgente",
  },
  {
    id: 2,
    nome: "Material escolar",
    categoria: "Educação",
    quantidade: 60,
    doado: 22,
    prioridade: "atenção",
  },
  {
    id: 3,
    nome: "Roupas infantis",
    categoria: "Vestuário",
    quantidade: 35,
    doado: 35,
    prioridade: "normal",
  },
  {
    id: 4,
    nome: "Leite em pó",
    categoria: "Alimentos",
    quantidade: 18,
    doado: 4,
    prioridade: "urgente",
  },
  {
    id: 5,
    nome: "Produtos de higiene",
    categoria: "Higiene",
    quantidade: 40,
    doado: 12,
    prioridade: "normal",
  },
];

const get = (term = "", prioridade = "todas") => {
  const search = term.toLowerCase().trim();
  const status = prioridade.toLowerCase().trim();

  return needs.filter((item) => {
    const correspondeBusca =
      item.nome.toLowerCase().includes(search) ||
      item.categoria.toLowerCase().includes(search);

    const correspondePrioridade =
      prioridade === "todas" ||
      item.prioridade.toLowerCase().includes(status);

    return correspondeBusca && correspondePrioridade;
  });
};

export { get };
