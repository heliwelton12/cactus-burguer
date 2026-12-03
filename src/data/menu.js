const add = (name, price) => ({ name, price });

export const categories = [
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'cachorro-quente', label: 'Cachorro-quente' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'pasteis', label: 'Pastéis' },
  { id: 'cuscuz', label: 'Cuscuz' },
  { id: 'tapiocas', label: 'Tapiocas' },
  { id: 'tapiocas-doces', label: 'Tapiocas doces' },
  { id: 'batatas', label: 'Batatas' },
];

export const products = [
  {
    id: 'misto', category: 'hamburgueres', name: 'Misto', price: 7,
    description: 'Pão, queijo e presunto.',
    removable: [], additions: [],
  },

  {
    id: 'hamburguer', category: 'hamburgueres', name: 'Hambúrguer', price: 8,
    description: 'Pão, carne, alface e tomate.',
    removable: ['alface', 'tomate'], additions: [],
  },

  {
    id: 'x-burguer', category: 'hamburgueres', name: 'X-Burguer', price: 10,
    description: 'Pão, carne, queijo, presunto, alface e tomate.',
    removable: ['alface', 'tomate'], additions: [],
  },

  {
    id: 'x-frango', category: 'hamburgueres', name: 'X-Frango', price: 13,
    description: 'Pão, carne, frango, queijo, presunto, milho, alface, tomate, cebola e batata palha.',
    removable: ['milho', 'alface', 'tomate', 'cebola', 'batata palha'], additions: [],
  },

  {
    id: 'x-calabresa', category: 'hamburgueres', name: 'X-Calabresa', price: 14,
    description: 'Pão, carne, calabresa, queijo, presunto, milho, alface, tomate, cebola e batata palha.',
    removable: ['milho', 'alface', 'tomate', 'cebola', 'batata palha'], additions: [],
  },

  {
    id: 'x-bacon', category: 'hamburgueres', name: 'X-Bacon', price: 14,
    description: 'Pão, carne, bacon, queijo, presunto, milho, alface, tomate, cebola e batata palha.',
    removable: ['milho', 'alface', 'tomate', 'cebola', 'batata palha'], additions: [],
  },

  {
    id: 'x-egg', category: 'hamburgueres', name: 'X-Egg', price: 12,
    description: 'Pão, carne, ovo, queijo, presunto, milho, alface, tomate, cebola e batata palha.',
    removable: ['milho', 'alface', 'tomate', 'cebola', 'batata palha'], additions: [],
  },

  {
    id: 'x-tudo', category: 'hamburgueres', name: 'X-Tudo', price: 24,
    description: 'Pão, carne, bacon, calabresa, frango, ovo, milho, tomate, alface, queijo, presunto e batata palha.',
    removable: ['milho', 'alface', 'tomate', 'batata palha'], additions: [],
  },

  {
    id: 'x-da-casa', category: 'hamburgueres', name: 'X-Da Casa', price: 27,
    description: 'Pão, 2 carnes, queijo, presunto, frango, ovo, calabresa, bacon, milho, carne desfiada, salsicha, alface, tomate e batata palha.',
    removable: ['milho', 'alface', 'tomate', 'batata palha'], additions: [],
  },

  {
    id: 'hotdog-simples', category: 'cachorro-quente', name: 'Simples', price: 5,
    description: 'Pão, salsicha, cenoura, ervilha, milho e batata palha.',
    removable: ['cenoura', 'ervilha', 'milho', 'batata palha'], additions: [add('Cheddar', 2), add('Catupiry', 2)],
  },

  {
    id: 'hotdog-duplo', category: 'cachorro-quente', name: 'Duplo', price: 9,
    description: 'Pão, 2 salsichas, cenoura, ervilha, milho e batata palha.',
    removable: ['cenoura', 'ervilha', 'milho', 'batata palha'], additions: [add('Cheddar', 2), add('Catupiry', 2)],
  },

  {
    id: 'hotdog-bacon', category: 'cachorro-quente', name: 'Bacon', price: 10,
    description: 'Pão, salsicha, bacon, milho, ervilha, cenoura e batata palha.',
    removable: ['cenoura', 'ervilha', 'milho', 'batata palha'], additions: [add('Cheddar', 2), add('Catupiry', 2)],
  },

  {
    id: 'hotdog-frango', category: 'cachorro-quente', name: 'Frango', price: 10,
    description: 'Pão, salsicha, frango, milho, ervilha, cenoura e batata palha.',
    removable: ['cenoura', 'ervilha', 'milho', 'batata palha'], additions: [add('Cheddar', 2), add('Catupiry', 2)],
  },

  {
    id: 'hotdog-calabresa', category: 'cachorro-quente', name: 'Calabresa', price: 10,
    description: 'Pão, salsicha, calabresa, milho, ervilha, cenoura e batata palha.',
    removable: ['cenoura', 'ervilha', 'milho', 'batata palha'], additions: [add('Cheddar', 2), add('Catupiry', 2)],
  },

  {
    id: 'guara-mix', category: 'bebidas', name: 'Guara Mix', price: 2.5,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'agua-com-gas', category: 'bebidas', name: 'Água com gás', price: 3,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'agua-sem-gas', category: 'bebidas', name: 'Água sem gás', price: 2.5,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'tubaina', category: 'bebidas', name: 'Tubaína 300 ml', price: 4,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'goobzinho', category: 'bebidas', name: 'Goobzinho', price: 2.5,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'yulo', category: 'bebidas', name: 'Yulo', price: 2.5,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'refri-1l-pepsi-guarana', category: 'bebidas', name: 'Refrigerante 1 L (Pepsi e Guaraná)', price: 9,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'refri-1l-goob', category: 'bebidas', name: 'Refrigerante 1 L Goob', price: 7,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'suco-natural', category: 'bebidas', name: 'Suco natural (copo de 200 ml)', price: 3,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'cafezinho', category: 'bebidas', name: 'Cafezinho', price: 2,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'cafe-com-leite', category: 'bebidas', name: 'Café com leite (copo)', price: 4,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'pastel-dueto-classico', category: 'pasteis', name: 'Dueto Clássico', price: 10,
    description: 'Queijo, presunto, milho e ervilha.',
    removable: ['milho', 'ervilha'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-classico-feira', category: 'pasteis', name: 'Clássico da Feira', price: 15,
    description: 'Carne, queijo, milho, azeitona e ervilha.',
    removable: ['milho', 'azeitona', 'ervilha'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-italiano', category: 'pasteis', name: 'Italiano', price: 12,
    description: 'Queijo, presunto, tomate e milho.',
    removable: ['tomate', 'milho'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-frango-bacon', category: 'pasteis', name: 'Franbacon', price: 14,
    description: 'Bacon, frango, queijo, milho e ervilha.',
    removable: ['milho', 'ervilha'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-pizza', category: 'pasteis', name: 'Pizza', price: 13,
    description: 'Queijo, presunto, cheddar, milho, azeitona, tomate e orégano.',
    removable: ['milho', 'azeitona', 'tomate', 'orégano'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-calabresa', category: 'pasteis', name: 'Calaboca', price: 13,
    description: 'Calabresa, milho, azeitona e requeijão cremoso.',
    removable: ['milho', 'azeitona'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-frango-queijo', category: 'pasteis', name: 'Frangolino', price: 14,
    description: 'Frango, queijo, milho, azeitona e requeijão cremoso.',
    removable: ['milho', 'azeitona'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-nordestino', category: 'pasteis', name: 'Nordestino', price: 18,
    description: 'Carne seca, queijo coalho e purê de banana-da-terra.',
    removable: [], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'pastel-o-bruto', category: 'pasteis', name: 'O Bruto', price: 22,
    description: 'Carne, frango, bacon, calabresa, queijo, presunto, milho, azeitona, tomate, orégano e requeijão cremoso.',
    removable: ['milho', 'azeitona', 'tomate', 'orégano'], additions: [add('Catupiry', 3), add('Cheddar', 3), add('Queijo', 4)],
  },

  {
    id: 'cuscuz-tradicional', category: 'cuscuz', name: 'Cuscuz Tradição', price: 6,
    description: 'Com manteiga.',
    removable: [], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-docura', category: 'cuscuz', name: 'Cuscuz Doçura', price: 7,
    description: 'Com coco e leite.',
    removable: [], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-raiz', category: 'cuscuz', name: 'Cuscuz Raiz', price: 8,
    description: 'Com ovos.',
    removable: [], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-fazenda', category: 'cuscuz', name: 'Cuscuz da Fazenda', price: 13,
    description: 'Frango desfiado, queijo e salada.',
    removable: ['salada'], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-nordestino', category: 'cuscuz', name: 'Cuscuz Nordestino', price: 15,
    description: 'Carne desfiada, banana-da-terra e queijo.',
    removable: [], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-estudante', category: 'cuscuz', name: 'Cuscuz do Estudante', price: 13,
    description: 'Calabresa, ovo e salada.',
    removable: ['salada'], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-da-casa', category: 'cuscuz', name: 'Cuscuz da Casa', price: 17,
    description: 'Com ensopado e salada.',
    removable: ['salada'], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-xodo-sertao', category: 'cuscuz', name: 'Xodó do Sertão', price: 18,
    description: 'Charque, queijo coalho e salada.',
    removable: ['salada'], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'cuscuz-xodo-sertao-2', category: 'cuscuz', name: 'Xodó do Sertão 2', price: 19,
    description: 'Charque, banana-da-terra e requeijão cremoso.',
    removable: [], additions: [add('Salada', 2), add('Banana-da-terra', 3)],
  },

  {
    id: 'tapioca-tradicional', category: 'tapiocas', name: 'Tapioca Tradição', price: 6,
    description: 'Com manteiga.',
    removable: [], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-mista', category: 'tapiocas', name: 'Tapioca Mista', price: 10,
    description: 'Queijo e presunto.',
    removable: [], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-fazenda', category: 'tapiocas', name: 'Da Fazenda', price: 14,
    description: 'Queijo e bacon.',
    removable: [], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-roca', category: 'tapiocas', name: 'Da Roça', price: 12,
    description: 'Queijo e calabresa.',
    removable: [], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-caipira', category: 'tapiocas', name: 'Caipira', price: 13,
    description: 'Frango desfiado, queijo e milho.',
    removable: ['milho'], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-especial', category: 'tapiocas', name: 'Especial', price: 15,
    description: 'Carne seca, queijo coalho e banana-da-terra.',
    removable: [], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-peru-charme', category: 'tapiocas', name: 'Peru com Charme', price: 18,
    description: 'Peito de peru, queijo coalho e requeijão cremoso.',
    removable: [], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'tapioca-tudaco', category: 'tapiocas', name: 'Tudaço', price: 20,
    description: 'Bacon, calabresa, frango, carne, peito de peru, milho, queijo, presunto e banana-da-terra.',
    removable: ['milho'], additions: [add('Milho', 2), add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'romeu-julieta', category: 'tapiocas-doces', name: 'Romeu e Julieta', price: 12,
    description: 'Queijo e goiabada.',
    removable: [], additions: [],
  },

  {
    id: 'tapioca-nutella', category: 'tapiocas-doces', name: 'Nutella', price: 15,
    description: '',
    removable: [], additions: [],
  },

  {
    id: 'batata-tradicional-pequena', category: 'batatas', name: 'Batata Tradicional — Pequena', price: 9,
    description: 'Porção pequena.',
    removable: [], additions: [add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'batata-tradicional-media', category: 'batatas', name: 'Batata Tradicional — Média', price: 11,
    description: 'Porção média.',
    removable: [], additions: [add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'batata-calabresa-pequena', category: 'batatas', name: 'Batata com Calabresa — Pequena', price: 12,
    description: 'Porção pequena.',
    removable: [], additions: [add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'batata-calabresa-media', category: 'batatas', name: 'Batata com Calabresa — Média', price: 14,
    description: 'Porção média.',
    removable: [], additions: [add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'batata-bacon-pequena', category: 'batatas', name: 'Batata com Bacon — Pequena', price: 13,
    description: 'Porção pequena.',
    removable: [], additions: [add('Cheddar', 3), add('Catupiry', 3)],
  },

  {
    id: 'batata-bacon-media', category: 'batatas', name: 'Batata com Bacon — Média', price: 15,
    description: 'Porção média.',
    removable: [], additions: [add('Cheddar', 3), add('Catupiry', 3)],
  },
];
