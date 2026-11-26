// O backend ainda não tem recompensas: este catálogo segue o protótipo do Stitch
// e deve ser trocado pelo GET da API quando ela existir.
export const FAIXAS_RECOMPENSA = [
  {
    pontos: 10,
    titulo: 'Mimos Rápidos',
    recompensas: [
      {
        id: 'shot-termogenico',
        nome: 'Shot Matinal Termogênico Grátis',
        descricao: 'Gengibre, limão e cúrcuma 60ml.',
        icone: 'local_drink',
      },
      {
        id: 'granola-artesanal',
        nome: 'Adicional Granola Artesanal',
        descricao: 'Porção crocante de 50g para seu bowl.',
        icone: 'rice_bowl',
      },
    ],
  },
  {
    pontos: 20,
    titulo: 'Sucos & Bebidas Grátis',
    recompensas: [
      {
        id: 'suco-laranja',
        nome: 'Suco Laranja Pêra Grátis',
        descricao: 'Copo de 300ml, espremido na hora, 100% natural.',
        icone: 'local_drink',
      },
      {
        id: 'agua-coco',
        nome: 'Água de Coco Gelada Grátis',
        descricao: 'Garrafinha de 400ml para se refrescar.',
        icone: 'water_full',
      },
    ],
  },
  {
    pontos: 30,
    titulo: 'Refeições & Sucos Especiais',
    recompensas: [
      {
        id: 'bowl-acai',
        nome: 'Bowl de Açaí Artesanal Médio',
        descricao: 'Tigela de 350g com banana e granola.',
        icone: 'rice_bowl',
      },
      {
        id: 'suco-verde',
        nome: 'Suco Verde Especial 500ml',
        descricao: 'Couve, maçã verde, limão e gengibre.',
        icone: 'eco',
      },
      {
        id: 'sanduiche-frango',
        nome: 'Sanduíche Frango c/ Ricota',
        descricao: 'Pão integral, frango desfiado e ricota temperada.',
        icone: 'lunch_dining',
      },
    ],
  },
];
