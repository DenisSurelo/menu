export const RESTAURANT_INFO = {
  name: 'La Tavola',
  heroImage:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
  phone: '+38 (067) 555-24-10',
};

export const MENU_CATEGORIES = [
  { id: 'all', label: { ua: 'Усі страви', en: 'All', ru: 'Все блюда' } },
  { id: 'breakfasts', label: { ua: 'Сніданки', en: 'Breakfasts', ru: 'Завтраки' } },
  { id: 'starters', label: { ua: 'Закуски', en: 'Starters', ru: 'Закуски' } },
  { id: 'salads', label: { ua: 'Салати', en: 'Salads', ru: 'Салаты' } },
  { id: 'soups', label: { ua: 'Супи', en: 'Soups', ru: 'Супы' } },
  { id: 'mains', label: { ua: 'Гаряче', en: 'Mains', ru: 'Горячее' } },
  { id: 'pasta', label: { ua: 'Паста та різото', en: 'Pasta & Risotto', ru: 'Паста и ризотто' } },
  { id: 'desserts', label: { ua: 'Десерти', en: 'Desserts', ru: 'Десерты' } },
  { id: 'drinks', label: { ua: 'Напої', en: 'Drinks', ru: 'Напитки' } },
];

export const MENU_ITEMS = [
  {
    id: 1,
    category: 'breakfasts',
    name: {
      ua: 'Скрембл з лососем та авокадо на бріоші',
      en: 'Salmon & Avocado Scramble on Brioche',
      ru: 'Скрэмбл с лососем и авокадо на бриоши',
    },
    description: {
      ua: 'Повітряний скрембл на вершковому маслі, слабосолоний лосось, стиглий авокадо та мікрозелень.',
      en: 'Fluffy butter scramble, cured salmon, ripe avocado, and microgreens.',
      ru: 'Воздушный скрэмбл на сливочном масле, слабосолёный лосось, спелый авокадо и микрозелень.',
    },
    weight: { ua: '260 г', en: '260 g', ru: '260 г' },
    price: 345,
    tag: { ua: 'Хіт', en: 'Hit', ru: 'Хит' },
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    category: 'breakfasts',
    name: {
      ua: 'Сирники з фермерського творогу',
      en: 'Farm Cottage Cheese Pancakes',
      ru: 'Сырники из фермерского творога',
    },
    description: {
      ua: 'Рум’яні сирники зі сметаною, ягідним соусом та пелюстками мигдалю.',
      en: 'Golden syrniki with sour cream, berry coulis, and toasted almonds.',
      ru: 'Румяные сырники со сметаной, ягодным соусом и лепестками миндаля.',
    },
    weight: { ua: '240 г', en: '240 g', ru: '240 г' },
    price: 250,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    category: 'starters',
    name: {
      ua: 'Брускета з томатами та страчателою',
      en: 'Tomato & Stracciatella Bruschetta',
      ru: 'Брускетта с томатами и страчателлой',
    },
    description: {
      ua: 'Хрусткий тартін на заквасці, стиглі томати, вершкова страчатела та свіжий базилік.',
      en: 'Crispy sourdough tartine, ripe tomatoes, creamy stracciatella, and basil.',
      ru: 'Хрустящий тартин на закваске, спелые томаты, сливочная страчателла и свежий базилик.',
    },
    weight: { ua: '180 г', en: '180 g', ru: '180 г' },
    price: 240,
    tag: { ua: 'Хіт', en: 'Hit', ru: 'Хит' },
    image:
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    category: 'starters',
    name: {
      ua: 'Тартар з лосося з авокадо та юдзу',
      en: 'Salmon Tartare with Avocado & Yuzu',
      ru: 'Тартар из лосося с авокадо и юдзу',
    },
    description: {
      ua: 'Свіжий лосось, ніжний крем з авокадо, цитрусовий соус юдзу та хрусткі чіпси.',
      en: 'Fresh salmon, avocado cream, citrus yuzu dressing, and crispy chips.',
      ru: 'Свежий лосось, нежный крем из авокадо, цитрусовый соус юдзу и хрустящие чипсы.',
    },
    weight: { ua: '170 г', en: '170 g', ru: '170 г' },
    price: 380,
    tag: { ua: 'Від шефа', en: 'Chef’s', ru: 'От шефа' },
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    category: 'starters',
    name: {
      ua: 'Сирна тарілка до вина',
      en: 'Artisan Cheese Board',
      ru: 'Сырная тарелка к вину',
    },
    description: {
      ua: 'Пармезан, горгонзола, брі, камамбер, волоський горіх, виноград та трюфельний мед.',
      en: 'Parmesan, gorgonzola, brie, camembert, walnuts, grapes, and truffle honey.',
      ru: 'Пармезан, горгонзола, бри, камамбер, грецкий орех, виноград и трюфельный мёд.',
    },
    weight: { ua: '250 г', en: '250 g', ru: '250 г' },
    price: 420,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    category: 'salads',
    name: {
      ua: 'Теплий салат з телятиною та печеним перцем',
      en: 'Warm Veal & Roasted Pepper Salad',
      ru: 'Тёплый салат с телятиной и печёным перцем',
    },
    description: {
      ua: 'Соковита вирізка, мікс салатів, солодкий печений перець, чері та гірчично-медова заправка.',
      en: 'Tender veal, mixed greens, sweet roasted peppers, cherry tomatoes, honey-mustard dressing.',
      ru: 'Сочная вырезка, микс салатов, сладкий печёный перец, черри и горчично-медовая заправка.',
    },
    weight: { ua: '270 г', en: '270 g', ru: '270 г' },
    price: 365,
    tag: { ua: 'Хіт', en: 'Hit', ru: 'Хит' },
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    category: 'salads',
    name: {
      ua: 'Бурата з печеним гарбузом та руколою',
      en: 'Burrata with Roasted Pumpkin & Arugula',
      ru: 'Буррата с печёной тыквой и рукколой',
    },
    description: {
      ua: 'Вершкова бурата, карамелізований гарбуз, гарбузове насіння та бальзамічний крем.',
      en: 'Creamy burrata, caramelized pumpkin, pumpkin seeds, and balsamic glaze.',
      ru: 'Сливочная буррата, карамелизированная тыква, тыквенные семечки и бальзамический крем.',
    },
    weight: { ua: '240 г', en: '240 g', ru: '240 г' },
    price: 330,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    category: 'soups',
    name: {
      ua: 'Крем-суп з білих грибів з трюфельною олією',
      en: 'Porcini Cream Soup with Truffle Oil',
      ru: 'Крем-суп из белых грибов с трюфельным маслом',
    },
    description: {
      ua: 'Насичений грибний крем-суп з вершками, грінками з бріоші та ароматною олією.',
      en: 'Rich wild mushroom soup with cream, brioche croutons, and truffle oil.',
      ru: 'Насыщенный грибной крем-суп со сливками, гренками из бриоши и ароматным маслом.',
    },
    weight: { ua: '300 мл', en: '300 ml', ru: '300 мл' },
    price: 260,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    category: 'soups',
    name: {
      ua: 'Томатний суп з морепродуктами',
      en: 'Seafood Tomato Soup',
      ru: 'Томатный суп с морепродуктами',
    },
    description: {
      ua: 'Пряний томатний бульйон з тигровими креветками, мідіями, кальмарами та часниковим багетом.',
      en: 'Spiced tomato broth with tiger prawns, mussels, calamari, and garlic baguette.',
      ru: 'Пряный томатный бульон с тигровыми креветками, мидиями, кальмарами и чесночным багетом.',
    },
    weight: { ua: '330 мл', en: '330 ml', ru: '330 мл' },
    price: 390,
    tag: { ua: 'Від шефа', en: 'Chef’s', ru: 'От шефа' },
    image:
      'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 10,
    category: 'mains',
    name: {
      ua: 'Стейк Рібай з перцевим соусом',
      en: 'Ribeye Steak with Peppercorn Sauce',
      ru: 'Стейк Рибай с перечным соусом',
    },
    description: {
      ua: 'Мармурова яловичина прожарки medium, печений часник, розмарин та вершково-перцевий соус.',
      en: 'Medium marbled beef ribeye, roasted garlic, rosemary, and creamy peppercorn sauce.',
      ru: 'Мраморная говядина прожарки medium, печёный чеснок, розмарин и сливочно-перечный соус.',
    },
    weight: { ua: '300 г', en: '300 g', ru: '300 г' },
    price: 780,
    tag: { ua: 'Від шефа', en: 'Chef’s', ru: 'От шефа' },
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 11,
    category: 'mains',
    name: {
      ua: 'Філе дорадо з овочами гриль',
      en: 'Grilled Dorado Fillet with Vegetables',
      ru: 'Филе дорадо с овощами гриль',
    },
    description: {
      ua: 'Ніжне філе дорадо на грилі, цукіні, спаржа, томати чері та соус біле вино.',
      en: 'Grilled sea bream fillet, zucchini, asparagus, cherry tomatoes, white wine sauce.',
      ru: 'Нежное филе дорадо на гриле, цукини, спаржа, томаты черри и соус белое вино.',
    },
    weight: { ua: '280 г', en: '280 g', ru: '280 г' },
    price: 495,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 12,
    category: 'pasta',
    name: {
      ua: 'Різото з білими грибами та пармезаном',
      en: 'Porcini & Parmesan Risotto',
      ru: 'Ризотто с белыми грибами и пармезаном',
    },
    description: {
      ua: 'Рис арборіо, обсмажені білі гриби, пармезан 24-місячної витримки та трюфельна олія.',
      en: 'Arborio rice, sautéed porcini, 24-month aged parmesan, and truffle oil.',
      ru: 'Рис арборио, обжаренные белые грибы, пармезан 24-месячной выдержки и трюфельное масло.',
    },
    weight: { ua: '310 г', en: '310 g', ru: '310 г' },
    price: 375,
    tag: { ua: 'Хіт', en: 'Hit', ru: 'Хит' },
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 13,
    category: 'pasta',
    name: {
      ua: 'Тальятеле з креветками та соусом песто',
      en: 'Tagliatelle with Prawns & Pesto',
      ru: 'Тальятелле с креветками и соусом песто',
    },
    description: {
      ua: 'Домашня яєчна паста, тигрові креветки, базиліковий песто, кедрові горіхи та чері.',
      en: 'Fresh egg pasta, tiger prawns, basil pesto, pine nuts, and cherry tomatoes.',
      ru: 'Домашняя яичная паста, тигровые креветки, базиликовый песто, кедровые орехи и черри.',
    },
    weight: { ua: '290 г', en: '290 g', ru: '290 г' },
    price: 410,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 14,
    category: 'desserts',
    name: {
      ua: 'Класичний тірамісу',
      en: 'Classic Tiramisu',
      ru: 'Классический тирамису',
    },
    description: {
      ua: 'Савоярді, просочені свіжозвареним еспресо, крем маскарпоне та бельгійське какао.',
      en: 'Savoiardi soaked in fresh espresso, mascarpone cream, and Belgian cocoa.',
      ru: 'Савоярди, пропитанные свежесваренным эспрессо, крем маскарпоне и бельгийское какао.',
    },
    weight: { ua: '160 г', en: '160 g', ru: '160 г' },
    price: 220,
    tag: { ua: 'Хіт', en: 'Hit', ru: 'Хит' },
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 15,
    category: 'desserts',
    name: {
      ua: 'Баскський чізкейк із солоною карамеллю',
      en: 'Basque Cheesecake with Salted Caramel',
      ru: 'Баскский чизкейк с солёной карамелью',
    },
    description: {
      ua: 'Ніжна кремова серединка, карамелізована скоринка та тепла солона карамель.',
      en: 'Creamy center, caramelized crust, and warm salted caramel sauce.',
      ru: 'Нежная кремовая серединка, карамелизированная корочка и тёплая солёная карамель.',
    },
    weight: { ua: '175 г', en: '175 g', ru: '175 г' },
    price: 245,
    tag: { ua: 'Від шефа', en: 'Chef’s', ru: 'От шефа' },
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 16,
    category: 'drinks',
    name: {
      ua: 'Домашній лимонад маракуя-м’ята',
      en: 'Passionfruit & Mint Homemade Lemonade',
      ru: 'Домашний лимонад маракуйя-мята',
    },
    description: {
      ua: 'Освіжаючий лимонад на основі натурального пюре маракуї, лайма та свіжої м’яти.',
      en: 'Refreshing lemonade with natural passionfruit puree, lime, and fresh mint.',
      ru: 'Освежающий лимонад на основе натурального пюре маракуйи, лайма и свежей мяты.',
    },
    weight: { ua: '350 мл', en: '350 ml', ru: '350 мл' },
    price: 145,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 17,
    category: 'drinks',
    name: {
      ua: 'Капучино на мигдальному молоці',
      en: 'Almond Milk Cappuccino',
      ru: 'Капучино на миндальном молоке',
    },
    description: {
      ua: 'Збалансований еспресо 100% арабіка та ніжна мигдальна пінка.',
      en: 'Balanced 100% Arabica espresso with silky almond milk foam.',
      ru: 'Сбалансированный эспрессо 100% арабика и нежная миндальная пенка.',
    },
    weight: { ua: '250 мл', en: '250 ml', ru: '250 мл' },
    price: 115,
    tag: null,
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
  },
];
