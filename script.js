const CREDENCIAIS_SUPORTE = {
    usuario: 'admin',
    senha: '1234'
};

const CHAVE_BANCO = 'onyx_lojas_db_v2';
const CHAVE_SESSAO = 'onyx_suporte_logado';

const CHAVE_SEED = 'onyx_seed_familia_dog_v2';
const ID_FAMILIA_DOG = 1;

const CATALOGO_INICIAL_FAMILIA_DOG = [
    // Pizzas Salgadas
    { id: 1001, nome: "À Moda da Casa", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1002, nome: "À Moda do Pizzaiolo", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1003, nome: "Bauru", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1004, nome: "Champignon", categoria: "Pizzas", preco: 55.90, imagem: "", ativo: true },
    { id: 1005, nome: "Jardineira", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1006, nome: "Napolitana", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1007, nome: "Palmito", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1008, nome: "Paulista", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1009, nome: "Portuguesa", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1010, nome: "À Moda do Cliente", categoria: "Pizzas", preco: 65.00, imagem: "", ativo: true },
    { id: 1011, nome: "Alho e Óleo", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1012, nome: "Bacon", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1013, nome: "Brócolis Especial", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1014, nome: "Baiana", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1015, nome: "Calabresa com Cebolas", categoria: "Pizzas", preco: 39.90, imagem: "img/calabresa.jpg", ativo: true },
    { id: 1016, nome: "Calabresa Especial", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1017, nome: "Atum Especial", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1018, nome: "Grega", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1019, nome: "Atum com Cebolas", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1020, nome: "Atum com Mussarela", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1021, nome: "Bauru Especial", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1022, nome: "Brócolis", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1023, nome: "Caipira", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1024, nome: "Costela", categoria: "Pizzas", preco: 65.00, imagem: "", ativo: true },
    { id: 1025, nome: "Salame", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1026, nome: "Lombo", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1027, nome: "Milho Verde", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1028, nome: "Mussarela", categoria: "Pizzas", preco: 48.90, imagem: "img/queijo.jpg", ativo: true },
    { id: 1029, nome: "Nordestina", categoria: "Pizzas", preco: 65.00, imagem: "", ativo: true },
    { id: 1030, nome: "Portuguesa Especial", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1031, nome: "Toscana", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1032, nome: "Escarola", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1033, nome: "Frango com Catupiry", categoria: "Pizzas", preco: 50.00, imagem: "img/frango.jpg", ativo: true },
    { id: 1034, nome: "Imperador", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1035, nome: "Três Queijos", categoria: "Pizzas", preco: 53.00, imagem: "", ativo: true },
    { id: 1036, nome: "Tropical Bolonhesa", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1037, nome: "Vegetariana", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1038, nome: "Batata Frita", categoria: "Pizzas", preco: 65.00, imagem: "", ativo: true },
    { id: 1039, nome: "Frango Cremoso", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1040, nome: "Portuga", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1041, nome: "Frango Especial", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1042, nome: "Quatro Queijos", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1043, nome: "Siciliana", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1044, nome: "Tropical", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1045, nome: "Catupiry ou cheddar", categoria: "Pizzas", preco: 10.00, imagem: "", ativo: true },
    // Pizzas Doces
    { id: 1046, nome: "Banana", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1047, nome: "Brigadeiro", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1048, nome: "Explosão de Chocolate", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1049, nome: "Banana Caramelizada", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1050, nome: "Romeu e Julieta", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1051, nome: "KitKat", categoria: "Pizzas", preco: 70.00, imagem: "", ativo: true },
    { id: 1052, nome: "Pistache", categoria: "Pizzas", preco: 70.00, imagem: "", ativo: true },
    { id: 1053, nome: "Ovomaltine", categoria: "Pizzas", preco: 70.00, imagem: "", ativo: true },
    { id: 1054, nome: "Nutella", categoria: "Pizzas", preco: 80.00, imagem: "", ativo: true },
    { id: 1055, nome: "M&M's", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1056, nome: "Abacaxi Caramelizado", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1057, nome: "Uva e Chocolate", categoria: "Pizzas", preco: 60.00, imagem: "", ativo: true },
    { id: 1058, nome: "Doce de Leite", categoria: "Pizzas", preco: 50.00, imagem: "", ativo: true },
    { id: 1059, nome: "Chocolate", categoria: "Pizzas", preco: 55.00, imagem: "", ativo: true },
    { id: 1060, nome: "Morango", categoria: "Pizzas", preco: 65.00, imagem: "", ativo: true },
    { id: 1061, nome: "Chocolate branco ou preto", categoria: "Pizzas", preco: 7.00, imagem: "", ativo: true },
    // Esfirras
    { id: 2001, nome: "Alho e Óleo", categoria: "Esfirras", preco: 3.50, imagem: "", ativo: true },
    { id: 2002, nome: "Atum", categoria: "Esfirras", preco: 3.50, imagem: "", ativo: true },
    { id: 2003, nome: "Atum com Mussarela", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2004, nome: "Atum, Cebola e Catupiry", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2005, nome: "Bacon com Mussarela e Milho", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2006, nome: "Brócolis, Mussarela e Bacon", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2007, nome: "Brócolis Especial", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2008, nome: "Calabresa", categoria: "Esfirras", preco: 3.50, imagem: "", ativo: true },
    { id: 2009, nome: "Calabresa com Catupiry", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2010, nome: "Calabresa com Cheddar", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2011, nome: "Calabresa com Mussarela", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2012, nome: "Carne", categoria: "Esfirras", preco: 3.50, imagem: "img/esfiha.jpg", ativo: true },
    { id: 2013, nome: "Carne com Mussarela", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2014, nome: "Carne-seca com Mussarela", categoria: "Esfirras", preco: 7.00, imagem: "", ativo: true },
    { id: 2015, nome: "Costela", categoria: "Esfirras", preco: 7.00, imagem: "", ativo: true },
    { id: 2016, nome: "Dois Queijos", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2017, nome: "Escarola, Mussarela e Bacon", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2018, nome: "Frango", categoria: "Esfirras", preco: 3.50, imagem: "", ativo: true },
    { id: 2019, nome: "Frango com Catupiry", categoria: "Esfirras", preco: 4.50, imagem: "", ativo: true },
    { id: 2020, nome: "Frango com Cheddar", categoria: "Esfirras", preco: 4.50, imagem: "", ativo: true },
    { id: 2021, nome: "Frango com Mussarela", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2022, nome: "Napolitana", categoria: "Esfirras", preco: 4.50, imagem: "", ativo: true },
    { id: 2023, nome: "Palmito com Mussarela", categoria: "Esfirras", preco: 4.50, imagem: "", ativo: true },
    { id: 2024, nome: "Presunto, Ovo e Mussarela", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2025, nome: "Quatro Queijos", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2026, nome: "Queijo e Presunto", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2027, nome: "Queijo Mussarela", categoria: "Esfirras", preco: 3.50, imagem: "", ativo: true },
    { id: 2028, nome: "Três Queijos", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2029, nome: "Pepperoni", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2030, nome: "Chocolate", categoria: "Esfirras", preco: 5.00, imagem: "", ativo: true },
    { id: 2031, nome: "Chocolate e Morango", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    { id: 2032, nome: "Romeu e Julieta", categoria: "Esfirras", preco: 7.00, imagem: "", ativo: true },
    { id: 2033, nome: "M&M's", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2034, nome: "Abacaxi", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    { id: 2035, nome: "Banana", categoria: "Esfirras", preco: 7.00, imagem: "", ativo: true },
    { id: 2036, nome: "Banana Especial", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    { id: 2037, nome: "Chocolate e Granulado", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2038, nome: "Paçoca", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2039, nome: "Prestígio", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2040, nome: "Bis - Novidade", categoria: "Esfirras", preco: 7.00, imagem: "", ativo: true },
    { id: 2041, nome: "KitKat", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    { id: 2042, nome: "Pistache", categoria: "Esfirras", preco: 7.00, imagem: "", ativo: true },
    { id: 2043, nome: "Nutella", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    { id: 2044, nome: "Ovomaltine", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    { id: 2045, nome: "Nutella com Ovomaltine", categoria: "Esfirras", preco: 12.00, imagem: "", ativo: true },
    { id: 2046, nome: "Churros", categoria: "Esfirras", preco: 6.00, imagem: "", ativo: true },
    { id: 2047, nome: "Pistache com Uva", categoria: "Esfirras", preco: 8.00, imagem: "", ativo: true },
    { id: 2048, nome: "Chocolate com Uva", categoria: "Esfirras", preco: 10.00, imagem: "", ativo: true },
    // Pastéis
    { id: 3001, nome: "Brócolis, Mussarela e Bacon", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3002, nome: "Calabresa", categoria: "Pastéis", preco: 12.00, imagem: "", ativo: true },
    { id: 3003, nome: "Bauru", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3004, nome: "Carne", categoria: "Pastéis", preco: 12.00, imagem: "", ativo: true },
    { id: 3005, nome: "Costela", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3006, nome: "Costela com Cheddar", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3007, nome: "Costela com Requeijão", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3008, nome: "Carne com Mussarela", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3009, nome: "Frango com Catupiry", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3010, nome: "Frango com Requeijão", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3011, nome: "Frango", categoria: "Pastéis", preco: 12.00, imagem: "", ativo: true },
    { id: 3012, nome: "Frango com Cheddar", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3013, nome: "Queijo", categoria: "Pastéis", preco: 12.00, imagem: "", ativo: true },
    { id: 3014, nome: "Carne Dois", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3015, nome: "Palmito, Mussarela e Azeitona", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3016, nome: "Dois Queijos", categoria: "Pastéis", preco: 14.00, imagem: "", ativo: true },
    { id: 3017, nome: "Três Queijos", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3018, nome: "Pizza", categoria: "Pastéis", preco: 12.00, imagem: "", ativo: true },
    { id: 3019, nome: "Carne-seca com Mussarela", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3020, nome: "Calabresa com Mussarela", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3021, nome: "Escarola, Mussarela e Bacon", categoria: "Pastéis", preco: 14.00, imagem: "", ativo: true },
    { id: 3022, nome: "Especial", categoria: "Pastéis", preco: 18.00, imagem: "", ativo: true },
    { id: 3023, nome: "Banana", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3024, nome: "Brigadeiro", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3025, nome: "Chocolate com Abacaxi", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3026, nome: "M&M's", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3027, nome: "Chocolate com Morango", categoria: "Pastéis", preco: 17.00, imagem: "", ativo: true },
    { id: 3028, nome: "Romeu e Julieta", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3029, nome: "Chocolate Preto e Branco", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3030, nome: "Nutella", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    { id: 3031, nome: "Chocolate", categoria: "Pastéis", preco: 15.00, imagem: "", ativo: true },
    // Lanches
    { id: 4001, nome: "Bauru", categoria: "Lanches", preco: 35.00, imagem: "", ativo: true },
    { id: 4002, nome: "Calabresa", categoria: "Lanches", preco: 35.00, imagem: "", ativo: true },
    { id: 4003, nome: "Calabresa Especial", categoria: "Lanches", preco: 45.00, imagem: "", ativo: true },
    { id: 4004, nome: "Carne-seca", categoria: "Lanches", preco: 45.00, imagem: "", ativo: true },
    { id: 4005, nome: "Frango com Catupiry", categoria: "Lanches", preco: 35.00, imagem: "", ativo: true },
    { id: 4006, nome: "Frango Especial", categoria: "Lanches", preco: 40.00, imagem: "", ativo: true },
    { id: 4007, nome: "Lombo", categoria: "Lanches", preco: 40.00, imagem: "", ativo: true },
    { id: 4008, nome: "Costela", categoria: "Lanches", preco: 45.00, imagem: "", ativo: true },
    { id: 4009, nome: "Dog Simples", categoria: "Lanches", preco: 10.00, imagem: "", ativo: true },
    { id: 4010, nome: "Dog Duplo", categoria: "Lanches", preco: 12.00, imagem: "", ativo: true },
    { id: 4011, nome: "Dog Prensado", categoria: "Lanches", preco: 12.00, imagem: "", ativo: true },
    { id: 4012, nome: "Duplo Prensado", categoria: "Lanches", preco: 14.00, imagem: "", ativo: true },
    { id: 4013, nome: "Dog da Casa", categoria: "Lanches", preco: 18.00, imagem: "", ativo: true },
    { id: 4014, nome: "Dog Bacon", categoria: "Lanches", preco: 20.00, imagem: "", ativo: true },
    { id: 4015, nome: "Dog Sensação", categoria: "Lanches", preco: 15.00, imagem: "", ativo: true },
    { id: 4016, nome: "Dog de Banana", categoria: "Lanches", preco: 15.00, imagem: "", ativo: true },
    { id: 4017, nome: "Dog de Chocolate", categoria: "Lanches", preco: 10.00, imagem: "", ativo: true },
    { id: 4018, nome: "Dog Prestígio", categoria: "Lanches", preco: 12.00, imagem: "", ativo: true },
    { id: 4019, nome: "Dog de Pistache com Uva", categoria: "Lanches", preco: 13.00, imagem: "", ativo: true },
    { id: 4020, nome: "Dog de Chocolate com Uva", categoria: "Lanches", preco: 13.00, imagem: "", ativo: true },
    { id: 4021, nome: "Dog de Abacaxi", categoria: "Lanches", preco: 15.00, imagem: "", ativo: true },
    { id: 4022, nome: "Dog de M&M's", categoria: "Lanches", preco: 15.00, imagem: "", ativo: true },
    // Dogs no prato
    { id: 5001, nome: "À Moda da Casa", categoria: "Dogs no prato", preco: 25.00, imagem: "", ativo: true },
    { id: 5002, nome: "Dog Bacon", categoria: "Dogs no prato", preco: 27.00, imagem: "img/dog.jpg", ativo: true },
    { id: 5003, nome: "Baiana", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5004, nome: "Bauru Especial", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5005, nome: "Brócolis", categoria: "Dogs no prato", preco: 25.00, imagem: "", ativo: true },
    { id: 5006, nome: "Brócolis Especial", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5007, nome: "Calabresa", categoria: "Dogs no prato", preco: 23.00, imagem: "", ativo: true },
    { id: 5008, nome: "Calabresa Especial", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5009, nome: "Costela", categoria: "Dogs no prato", preco: 30.00, imagem: "", ativo: true },
    { id: 5010, nome: "Carne-seca", categoria: "Dogs no prato", preco: 30.00, imagem: "", ativo: true },
    { id: 5011, nome: "Frango com Catupiry", categoria: "Dogs no prato", preco: 25.00, imagem: "", ativo: true },
    { id: 5012, nome: "Frango Especial", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5013, nome: "Atum", categoria: "Dogs no prato", preco: 25.00, imagem: "", ativo: true },
    { id: 5014, nome: "Jardineiro", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5015, nome: "Mussarela", categoria: "Dogs no prato", preco: 23.00, imagem: "", ativo: true },
    { id: 5016, nome: "Dois Queijos", categoria: "Dogs no prato", preco: 23.00, imagem: "", ativo: true },
    { id: 5017, nome: "Três Queijos", categoria: "Dogs no prato", preco: 25.00, imagem: "", ativo: true },
    { id: 5018, nome: "Quatro Queijos", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5019, nome: "Grego", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5020, nome: "Lombo", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5021, nome: "Português", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    { id: 5022, nome: "Caipira", categoria: "Dogs no prato", preco: 27.00, imagem: "", ativo: true },
    // Bebidas
    { id: 6001, nome: "Coca-Cola 2 L", categoria: "Bebidas", preco: 17.00, imagem: "", ativo: true },
    { id: 6002, nome: "Fanta Laranja 2 L", categoria: "Bebidas", preco: 17.00, imagem: "", ativo: true },
    { id: 6003, nome: "Guaraná Antarctica 1,5 L", categoria: "Bebidas", preco: 15.00, imagem: "", ativo: true },
    { id: 6004, nome: "Fanta Uva 2 L", categoria: "Bebidas", preco: 17.00, imagem: "", ativo: true },
    { id: 6005, nome: "Fanta Laranja - lata", categoria: "Bebidas", preco: 6.00, imagem: "", ativo: true },
    { id: 6006, nome: "Fanta Uva - lata", categoria: "Bebidas", preco: 6.00, imagem: "", ativo: true },
    { id: 6007, nome: "Coca-Cola - lata", categoria: "Bebidas", preco: 6.00, imagem: "img/coca.jpg", ativo: true },
    { id: 6008, nome: "Convenção", categoria: "Bebidas", preco: 8.00, imagem: "", ativo: true },
    { id: 6009, nome: "Original", categoria: "Bebidas", preco: 5.00, imagem: "", ativo: true },
    { id: 6010, nome: "Skol", categoria: "Bebidas", preco: 5.00, imagem: "", ativo: true },
    { id: 6011, nome: "Heineken - lata", categoria: "Bebidas", preco: 7.00, imagem: "", ativo: true },
    { id: 6012, nome: "Suco com água", categoria: "Bebidas", preco: 10.00, imagem: "", ativo: true },
    { id: 6013, nome: "Suco com leite", categoria: "Bebidas", preco: 12.00, imagem: "", ativo: true }
];

let lojasCadastradas = [];
let lojaAtualId = null;
let lojaEditandoId = null;
let produtoEditandoId = null;

function carregarBanco() {
    try {
        const salvo = localStorage.getItem(CHAVE_BANCO);
        lojasCadastradas = salvo ? JSON.parse(salvo) : [];
    } catch (e) {
        lojasCadastradas = [];
    }
    semearLojaPadrao();
}

function semearLojaPadrao() {
    try {
        let familiaDog = lojasCadastradas.find(l => l.id === ID_FAMILIA_DOG);
        if (!familiaDog) {
            lojasCadastradas.unshift({
                id: ID_FAMILIA_DOG,
                nomeLoja: 'FAMILIA DOG',
                responsavel: 'Família Dog Pizzaria',
                whatsapp: '(11) 91640-0439',
                cidade: 'São Paulo',
                produtos: JSON.parse(JSON.stringify(CATALOGO_INICIAL_FAMILIA_DOG))
            });
            salvarBanco();
        } else if (!localStorage.getItem(CHAVE_SEED) && (!familiaDog.produtos || familiaDog.produtos.length === 0)) {
            familiaDog.produtos = JSON.parse(JSON.stringify(CATALOGO_INICIAL_FAMILIA_DOG));
            salvarBanco();
        }
        localStorage.setItem(CHAVE_SEED, '1');
    } catch (e) {}
}

function salvarBanco() {
    try {
        localStorage.setItem(CHAVE_BANCO, JSON.stringify(lojasCadastradas));
    } catch (e) {}
}

function esc(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

// ---------- MÁSCARA DE MOEDA ----------
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const reais = (v) => moeda.format(Number(v) || 0);

function valorNumerico(input) {
    const digitos = input.value.replace(/\D/g, '');
    return digitos ? Number(digitos) / 100 : NaN;
}

function mascararMoeda(input) {
    const digitos = input.value.replace(/\D/g, '');
    input.value = digitos ? moeda.format(Number(digitos) / 100) : '';
}

document.addEventListener('input', (e) => {
    if (e.target.classList && e.target.classList.contains('input-moeda')) mascararMoeda(e.target);
});

document.addEventListener('DOMContentLoaded', () => {
    carregarBanco();

    const $ = (id) => document.getElementById(id);
    const loginScreen = $('login-screen');
    const dashboardScreen = $('dashboard-screen');
    const formLogin = $('form-suporte-login');
    const loginErro = $('login-erro');
    const buscaCliente = $('busca-cliente');
    const lojaAtual = () => lojasCadastradas.find(l => l.id === lojaAtualId);

    // ---------- LOGIN ----------
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = $('sup-user').value.trim().toLowerCase();
        const pass = $('sup-pass').value.trim();

        if ((user === CREDENCIAIS_SUPORTE.usuario || user === 'admin@onyx.com') && pass === CREDENCIAIS_SUPORTE.senha) {
            loginErro.classList.add('hidden');
            try { sessionStorage.setItem(CHAVE_SESSAO, '1'); } catch (e) {}
            entrar();
        } else {
            loginErro.textContent = 'Usuário ou senha inválidos. Use admin / 1234.';
            loginErro.classList.remove('hidden');
        }
    });

    $('btn-logout').addEventListener('click', () => {
        try { sessionStorage.removeItem(CHAVE_SESSAO); } catch (e) {}
        history.replaceState(null, '', location.pathname);
        dashboardScreen.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        formLogin.reset();
        voltarParaClientes();
    });

    // ---------- CLIENTES ----------
    function renderizarClientes(filtro = '') {
        const grid = $('lista-clientes-grid');
        grid.innerHTML = '';

        const termo = filtro.toLowerCase();
        const filtradas = lojasCadastradas.filter(loja =>
            loja.nomeLoja.toLowerCase().includes(termo) ||
            loja.cidade.toLowerCase().includes(termo) ||
            loja.responsavel.toLowerCase().includes(termo)
        );

        if (!filtradas.length) {
            grid.innerHTML = `<p class="hint-text" style="grid-column:1/-1">${
                lojasCadastradas.length
                    ? 'Nenhum cliente encontrado.'
                    : 'Nenhum cliente cadastrado. Clique em “+ Novo Cliente” para começar.'
            }</p>`;
            return;
        }

        filtradas.forEach(loja => {
            const card = document.createElement('div');
            card.className = 'cliente-card';
            card.innerHTML = `
                <div>
                    <div class="cliente-card-top">
                        <h3>${esc(loja.nomeLoja)}</h3>
                        <span class="status-ativo">Ativa</span>
                    </div>
                    <div class="cliente-info">
                        <p><strong>Responsável:</strong> ${esc(loja.responsavel)}</p>
                        <p><strong>WhatsApp:</strong> ${esc(loja.whatsapp)}</p>
                        <p><strong>Cidade:</strong> ${esc(loja.cidade)}</p>
                        <p><strong>Produtos:</strong> ${loja.produtos.length} itens cadastrados no CRM</p>
                    </div>
                </div>
                <a class="btn-acessar-loja btn-link" href="#loja-${loja.id}">Gerenciar Produtos e Preços →</a>
                <div class="card-actions">
                    <a class="btn-outline btn-link" href="cardapio.html?loja=${loja.id}" target="_blank" rel="noopener">Cardápio ↗</a>
                    <button class="btn-outline" data-editar="${loja.id}">Editar</button>
                    <button class="btn-outline btn-excluir" data-excluir="${loja.id}">Excluir</button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    $('lista-clientes-grid').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        if (btn.dataset.editar) abrirModalCliente(Number(btn.dataset.editar));
        if (btn.dataset.excluir) {
            const id = Number(btn.dataset.excluir);
            const loja = lojasCadastradas.find(l => l.id === id);
            if (loja && confirm(`Excluir "${loja.nomeLoja}" e todos os produtos dela?`)) {
                lojasCadastradas = lojasCadastradas.filter(l => l.id !== id);
                salvarBanco();
                renderizarClientes(buscaCliente.value);
            }
        }
    });

    buscaCliente.addEventListener('input', (e) => renderizarClientes(e.target.value));

    const modalCliente = $('modal-cliente');
    const formCliente = $('form-novo-cliente');

    function abrirModalCliente(idEdicao = null) {
        lojaEditandoId = idEdicao;
        formCliente.reset();

        if (idEdicao) {
            const loja = lojasCadastradas.find(l => l.id === idEdicao);
            if (!loja) return;
            $('modal-cliente-titulo').textContent = 'Editar Cliente';
            $('cli-nome').value = loja.nomeLoja;
            $('cli-cidade').value = loja.cidade;
            $('cli-responsavel').value = loja.responsavel;
            $('cli-telefone').value = loja.whatsapp;
        } else {
            $('modal-cliente-titulo').textContent = 'Cadastrar Novo Cliente';
        }

        modalCliente.classList.remove('hidden');
        $('cli-nome').focus();
    }

    $('btn-novo-cliente').addEventListener('click', () => abrirModalCliente());
    $('btn-editar-loja').addEventListener('click', () => abrirModalCliente(lojaAtualId));
    $('btn-fechar-modal-cliente').addEventListener('click', () => modalCliente.classList.add('hidden'));

    formCliente.addEventListener('submit', (e) => {
        e.preventDefault();
        const dados = {
            nomeLoja: $('cli-nome').value.trim(),
            responsavel: $('cli-responsavel').value.trim(),
            whatsapp: $('cli-telefone').value.trim(),
            cidade: $('cli-cidade').value.trim()
        };

        if (lojaEditandoId) {
            const loja = lojasCadastradas.find(l => l.id === lojaEditandoId);
            if (loja) Object.assign(loja, dados);
            if (lojaAtualId === lojaEditandoId) atualizarCabecalhoLoja(loja);
        } else {
            lojasCadastradas.push({ id: Date.now(), ...dados, produtos: [] });
            buscaCliente.value = '';
        }

        salvarBanco();
        modalCliente.classList.add('hidden');
        renderizarClientes(buscaCliente.value);
    });

    // ---------- PRODUTOS ----------
    function atualizarCabecalhoLoja(loja) {
        $('titulo-loja-selecionada').textContent = loja.nomeLoja;
        $('subtitulo-loja-selecionada').textContent = `Responsável: ${loja.responsavel} • ${loja.whatsapp}`;
        $('link-cardapio').href = `cardapio.html?loja=${loja.id}`;
        $('link-cardapio').target = '_blank';
        $('link-cardapio').rel = 'noopener';
    }

    const buscaProduto = $('busca-produto');
    const filtroCategoriaProduto = $('filtro-categoria-produto');

    function abrirProdutosCliente(id) {
        lojaAtualId = id;
        const loja = lojaAtual();
        if (!loja) return;

        if (buscaProduto) buscaProduto.value = '';
        if (filtroCategoriaProduto) filtroCategoriaProduto.value = '';

        atualizarCabecalhoLoja(loja);
        $('view-clientes').classList.add('hidden');
        $('view-produtos').classList.remove('hidden');
        renderizarTabelaProdutos(loja);
    }

    function voltarParaClientes() {
        lojaAtualId = null;
        $('view-produtos').classList.add('hidden');
        $('view-clientes').classList.remove('hidden');
        renderizarClientes(buscaCliente.value);
    }

    function renderizarTabelaProdutos(loja) {
        const tbody = $('tabela-produtos-body');
        tbody.innerHTML = '';

        if (!loja.produtos.length) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#78746E">Nenhum produto cadastrado no CRM. Clique em “+ Adicionar Produto”.</td></tr>';
            return;
        }

        const termo = buscaProduto ? buscaProduto.value.trim().toLowerCase() : '';
        const catFiltro = filtroCategoriaProduto ? filtroCategoriaProduto.value : '';

        const listaFiltrada = loja.produtos.filter(prod => {
            const bateTexto = !termo ||
                prod.nome.toLowerCase().includes(termo) ||
                String(prod.id).includes(termo);
            const bateCat = !catFiltro || prod.categoria === catFiltro;
            return bateTexto && bateCat;
        });

        if (!listaFiltrada.length) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#78746E">Nenhum produto encontrado para essa busca.</td></tr>';
            return;
        }

        listaFiltrada.forEach(prod => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${prod.id}</td>
                <td><strong>${esc(prod.nome)}</strong></td>
                <td>${esc(prod.categoria)}</td>
                <td>${reais(prod.preco)}</td>
                <td>
                    <input type="text" inputmode="numeric" class="input-preco-edit input-moeda" id="preco-input-${prod.id}" value="${reais(prod.preco)}">
                </td>
                <td>
                    <select class="input-preco-edit" id="status-select-${prod.id}">
                        <option value="true" ${prod.ativo ? 'selected' : ''}>Ativo</option>
                        <option value="false" ${!prod.ativo ? 'selected' : ''}>Pausado</option>
                    </select>
                </td>
                <td>
                    <div class="acoes-produto">
                        <button class="btn-salvar-preco" data-acao="salvar" data-prod-id="${prod.id}">Salvar</button>
                        <button class="btn-outline btn-sm" data-acao="editar" data-prod-id="${prod.id}">Editar</button>
                        <button class="btn-outline btn-sm btn-excluir" data-acao="excluir" data-prod-id="${prod.id}">Excluir</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    $('tabela-produtos-body').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn || !btn.dataset.acao) return;

        const loja = lojaAtual();
        const prodId = Number(btn.dataset.prodId);
        const produto = loja && loja.produtos.find(p => p.id === prodId);
        if (!produto) return;

        if (btn.dataset.acao === 'salvar') {
            const novoPreco = valorNumerico($(`preco-input-${prodId}`));
            const novoStatus = $(`status-select-${prodId}`).value === 'true';

            if (isNaN(novoPreco) || novoPreco < 0) {
                alert('Digite um valor numérico válido para o preço.');
                return;
            }

            produto.preco = novoPreco;
            produto.ativo = novoStatus;
            salvarBanco();
            renderizarTabelaProdutos(loja);
            mostrarToast(`Preço de "${produto.nome}" atualizado para ${reais(novoPreco)}!`);
        }

        if (btn.dataset.acao === 'editar') abrirModalProduto(produto);

        if (btn.dataset.acao === 'excluir' && confirm(`Excluir o produto "${produto.nome}"?`)) {
            loja.produtos = loja.produtos.filter(p => p.id !== prodId);
            salvarBanco();
            renderizarTabelaProdutos(loja);
            mostrarToast(`Produto "${produto.nome}" excluído.`);
        }
    });

    function mostrarToast(msg) {
        const toast = $('toast-sucesso');
        toast.textContent = msg;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3000);
    }

    const modalProduto = $('modal-produto');
    const formProduto = $('form-novo-produto');

    function abrirModalProduto(produto = null) {
        produtoEditandoId = produto ? produto.id : null;
        formProduto.reset();
        $('modal-produto-titulo').textContent = produto ? 'Editar Produto' : 'Novo Produto no Cardápio';

        if (produto) {
            $('prod-nome').value = produto.nome;
            $('prod-categoria').value = produto.categoria;
            $('prod-preco').value = reais(produto.preco);
            $('prod-imagem').value = produto.imagem || '';
        }
        modalProduto.classList.remove('hidden');
    }

    if (buscaProduto) {
        buscaProduto.addEventListener('input', () => {
            const loja = lojaAtual();
            if (loja) renderizarTabelaProdutos(loja);
        });
    }

    if (filtroCategoriaProduto) {
        filtroCategoriaProduto.addEventListener('change', () => {
            const loja = lojaAtual();
            if (loja) renderizarTabelaProdutos(loja);
        });
    }

    $('btn-novo-produto').addEventListener('click', () => abrirModalProduto());
    $('btn-fechar-modal').addEventListener('click', () => modalProduto.classList.add('hidden'));

    formProduto.addEventListener('submit', (e) => {
        e.preventDefault();
        const loja = lojaAtual();
        if (!loja) return;

        const nome = $('prod-nome').value.trim();
        const categoria = $('prod-categoria').value;
        const preco = valorNumerico($('prod-preco'));
        const imagem = $('prod-imagem').value.trim();
        if (isNaN(preco)) { alert('Digite um preço válido.'); return; }

        if (produtoEditandoId) {
            const produto = loja.produtos.find(p => p.id === produtoEditandoId);
            if (produto) Object.assign(produto, { nome, categoria, preco, imagem });
            mostrarToast(`Produto "${nome}" atualizado!`);
        } else {
            loja.produtos.push({ id: Date.now(), nome, categoria, preco, imagem, ativo: true });
            mostrarToast(`Produto "${nome}" adicionado com sucesso!`);
        }

        salvarBanco();
        renderizarTabelaProdutos(loja);
        modalProduto.classList.add('hidden');
    });

    // ---------- BACKUP (exportar / importar) ----------
    $('btn-exportar').addEventListener('click', () => {
        const conteudo = JSON.stringify({ app: 'onyx', versao: 1, lojas: lojasCadastradas }, null, 2);
        const blob = new Blob([conteudo], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `onyx-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });

    $('btn-importar').addEventListener('click', () => $('input-importar').click());

    $('input-importar').addEventListener('change', (e) => {
        const arquivo = e.target.files[0];
        if (!arquivo) return;

        const leitor = new FileReader();
        leitor.onload = () => {
            try {
                const dados = JSON.parse(leitor.result);
                const lojas = Array.isArray(dados) ? dados : dados.lojas;

                const valido = Array.isArray(lojas) && lojas.every(l =>
                    l && typeof l.id === 'number' && typeof l.nomeLoja === 'string' &&
                    Array.isArray(l.produtos) &&
                    l.produtos.every(p => typeof p.id === 'number' && typeof p.nome === 'string' && typeof p.preco === 'number')
                );
                if (!valido) throw new Error('formato inválido');

                if (confirm(`Importar ${lojas.length} cliente(s)? Os dados atuais serão substituídos.`)) {
                    lojasCadastradas = lojas.map(l => ({
                        ...l,
                        responsavel: l.responsavel || '',
                        whatsapp: l.whatsapp || '',
                        cidade: l.cidade || ''
                    }));
                    salvarBanco();
                    renderizarClientes(buscaCliente.value);
                }
            } catch (err) {
                alert('Arquivo inválido. Use um backup exportado por este painel.');
            }
            e.target.value = '';
        };
        leitor.readAsText(arquivo);
    });

    // ---------- NAVEGAÇÃO POR ÂNCORAS ----------
    function entrar() {
        loginScreen.classList.add('hidden');
        dashboardScreen.classList.remove('hidden');
        rotear();
    }

    function rotear() {
        if (dashboardScreen.classList.contains('hidden')) return;
        const m = location.hash.match(/^#loja-(\d+)$/);
        if (m && lojasCadastradas.some(l => l.id === Number(m[1]))) abrirProdutosCliente(Number(m[1]));
        else voltarParaClientes();
    }

    window.addEventListener('hashchange', rotear);

    let logado = false;
    try { logado = sessionStorage.getItem(CHAVE_SESSAO) === '1'; } catch (e) {}
    if (logado) entrar();
});
