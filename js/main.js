const catalog = {
  categories: [
    {id:'fruits-secs', fr:'Fruits secs & noix', ar:'الفواكه الجافة والمكسرات', descriptionFr:'Noix et fruits secs pour une pause ou pour partager.', descriptionAr:'مكسرات وفواكه جافة للذوق أو للمشاركة.', image:'assets/nuts-and-seeds.jpg', icon:'🥜'},
    {id:'biscuits', fr:'Biscuits & chocolat', ar:'البسكويت والشوكولا', descriptionFr:'Les douceurs qui accompagnent bien une petite pause.', descriptionAr:'بسكويت وشوكولا لوقت البنة.', image:'assets/biscuits.jpg', icon:'🍪'},
    {id:'chips', fr:'Chips & snacks', ar:'الشيبس والسناكس', descriptionFr:'Du salé et du croustillant à emporter ou à partager.', descriptionAr:'لكل وقت', image:'assets/chips.jpg', icon:'🍿'},
    {id:'drinks', fr:'Eau & boissons', ar:'الماء والمشروبات', descriptionFr:'Une gorgée de fraîcheur.', descriptionAr:'برد على قلبك وانتعش!', image:'assets/drinks-cover.png', icon:'🥤'},
    {id:'bonbons', fr:'Bonbons & gommes', ar:'الحلوى والعلكة', descriptionFr:'Une sélection colorée pour les envies sucrées.', descriptionAr:'شي حاجة حلوة', image:'assets/candy.jpg', icon:'🍬'},
    {id:'glaces', fr:'Glaces', ar:'الكلاص', descriptionFr:'Une touche fraîche pour les journées chaudes.', descriptionAr:'باش تبرد الجو', image:'assets/ice-cream.jpg', icon:'🍦'}
  ],
  // Demonstration names and prices. Replace with the shop's actual catalog before selling.
  products: [
    {id:'noix-cajou',category:'fruits-secs',fr:'Noix de cajou',ar:'كاجو',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:10,image:'assets/Cashews.png',hideSize:true},
    {id:'mais-grille',category:'fruits-secs',fr:'Maïs grillé',ar:'الذرة',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:5,image:'assets/Corn.png',hideSize:true},
    {id:'cacahuetes-beldi',category:'fruits-secs',fr:'Cacahuètes beldi',ar:'كاوكاو بلدي',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:4,image:'assets/Penuts Baldi.png',hideSize:true},
    {id:'cacahuetes',category:'fruits-secs',fr:'Cacahuètes',ar:'كاوكاو',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:4,image:'assets/Penuts Normal.png',hideSize:true},
    {id:'pistaches',category:'fruits-secs',fr:'Pistaches',ar:'بيستاش',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:10,image:'assets/Pistachios.png',hideSize:true},
    {id:'graines-tournesol',category:'fruits-secs',fr:'Graines de tournesol',ar:'زريعة كحلة',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:4,image:'assets/Zri3a Ka7la.png',hideSize:true},
    {id:'amandes',category:'fruits-secs',fr:'Amandes nature',ar:'لوز عادي',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:6,image:'assets/Raw Almonds.png',hideSize:true},
    {id:'amandes-salees',category:'fruits-secs',fr:'Amandes salées',ar:'لوز مالح',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:8,image:'assets/Salted Almonds.png',hideSize:true},
    {id:'cacahuetes-sucrees',category:'fruits-secs',fr:'Cacahuètes sucrées',ar:'كاوكاو حلو',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:4,image:'assets/Sweet Peanuts (1).png',hideSize:true},
    {id:'noix',category:'fruits-secs',fr:'Noix',ar:'كركاع',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:8,image:'assets/Walnuts.png',hideSize:true},
    {id:'graines-courge-salees',category:'fruits-secs',fr:'Graines de courge salées',ar:'زريعة بيضا',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:6,image:'assets/Zri3a Bida Mal7a.png',hideSize:true},
    {id:'graines-courge-non-salees',category:'fruits-secs',fr:'Graines de courge non salées',ar:'زريعة بيضا مسوسة',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:6,image:'assets/Zri3a Bida Mssousa.png',hideSize:true},
    {id:'raisins-secs',category:'fruits-secs',fr:'Raisins secs',ar:'زبيب',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:3,image:'assets/Raisins.png',hideSize:true},
    {id:'cacahuetes-fromage-piment',category:'fruits-secs',fr:'Cacahuètes au fromage et au piment',ar:'كاوكاو فرماج حار',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:5,image:'assets/Chilli Cheese Peanuts.png',hideSize:true},
    {id:'cacahuetes-fromage',category:'fruits-secs',fr:'Cacahuètes au fromage',ar:'كاوكاو فرماج',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:5,image:'assets/Cheese Peanuts.png',hideSize:true},
    {id:'melange-fruits-secs',category:'fruits-secs',fr:'Mélange de fruits secs',ar:'مخلوط الفواكه الجافة',sizeFr:'Paquet 50 g',sizeAr:'كيس 50 غ',listingFr:'50 g',listingAr:'50 غ',price:7,image:'assets/Mixed dried fruits (1).png',hideSize:true},
    {id:'trident-fraise-6',category:'bonbons',fr:'Trident fraise',ar:'ترايدنت فريز',sizeFr:'Paquet',sizeAr:'علبة',price:6,image:'assets/Trident Fraise - 6dh.png'},
    {id:'trident-fresh-menthe-poivree',category:'bonbons',fr:'Trident Fresh menthe poivrée',ar:'ترايدنت فريش نعناع قوي',sizeFr:'Paquet',sizeAr:'علبة',price:6,image:'assets/Trident Fresh Peppermint - 6dh.png'},
    {id:'trident-fresh-menthe-verte',category:'bonbons',fr:'Trident Fresh menthe verte',ar:'ترايدنت فريش نعناع أخضر',sizeFr:'Paquet',sizeAr:'علبة',price:6,image:'assets/Trident Fresh Spearmint- 6dh.png'},
    {id:'trident-fraise-4',category:'bonbons',fr:'Trident fraise',ar:'ترايدنت فريز',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Trident Fraise - 4dh.png'},
    {id:'trident-menthe-poivree',category:'bonbons',fr:'Trident menthe poivrée',ar:'ترايدنت نعناع قوي',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Trident Peppermint - 4dh.png'},
    {id:'trident-menthe-verte',category:'bonbons',fr:'Trident menthe verte',ar:'ترايدنت نعناع أخضر',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Trident Spearmint - 4dh.png'},
    {id:'trident-pasteque',category:'bonbons',fr:'Trident pastèque',ar:'ترايدنت دلاح',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Trident Watermelon - 4dh.png'},
    {id:'clorets-citron-menthe',category:'bonbons',fr:'Clorets citron-menthe',ar:'كلوريتس حامض ونعناع',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Clorets Lemon Mint - 4dh.png'},
    {id:'clorets-menthe-douce',category:'bonbons',fr:'Clorets menthe douce',ar:'كلوريتس نعناع خفيف',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Clorets Mild Mint - 4dh.png'},
    {id:'clorets-menthe-originale',category:'bonbons',fr:'Clorets menthe originale',ar:'كلوريتس نعناع أصلي',sizeFr:'Paquet',sizeAr:'علبة',price:4,image:'assets/Clorets Original Mint - 4dh.png'},
    {id:'mentos-bubble-fresh',category:'bonbons',fr:'Mentos Bubble Fresh',ar:'مينتوس بابل فريش',sizeFr:'Paquet',sizeAr:'علبة',price:13,image:'assets/Mentos Bubble Fresh - 13dh.png'},
    {id:'mentos-fraise',category:'bonbons',fr:'Mentos fraise',ar:'مينتوس فريز',sizeFr:'Paquet',sizeAr:'علبة',price:13,image:'assets/Mentos Fraise - 13dh.png'},
    {id:'mentos-fresh-mint',category:'bonbons',fr:'Mentos Fresh Mint',ar:'مينتوس فريش مينت',sizeFr:'Paquet',sizeAr:'علبة',price:13,image:'assets/Mentos Fresh Mint - 13dh.png'},
    {id:'mentos-menthe',category:'bonbons',fr:'Mentos menthe',ar:'مينتوس نعناع',sizeFr:'Paquet',sizeAr:'علبة',price:13,image:'assets/Mentos Mint - 13dh.png'},
    {id:'fini-roller-mix',category:'bonbons',fr:'Fini Roller mix',ar:'فيني رولر ميكس',sizeFr:'À la pièce',sizeAr:'بالحبة',price:4,image:'assets/Fini Roller Mix - 4dh.png'},
    {id:'fini-roller-framboise',category:'bonbons',fr:'Fini Roller framboise',ar:'فيني رولر فرامبواز',sizeFr:'À la pièce',sizeAr:'بالحبة',price:4,image:'assets/Fini Roller Raspberry - 4dh.png'},
    {id:'fini-roller-pasteque',category:'bonbons',fr:'Fini Roller pastèque',ar:'فيني رولر دلاح',sizeFr:'À la pièce',sizeAr:'بالحبة',price:4,image:'assets/Fini Roller Watermelon - 4dh.png'},
    {id:'bubbaloo-fraise',category:'bonbons',fr:'Bubbaloo fraise',ar:'بوبالو فريز',sizeFr:'À la pièce',sizeAr:'بالحبة',price:0.5,image:'assets/Bubbaloo - 0.5dh.png'},
    {id:'bubbaloo-tutti-frutti',category:'bonbons',fr:'Bubbaloo tutti-frutti',ar:'بوبالو توتي فروتي',sizeFr:'À la pièce',sizeAr:'بالحبة',price:0.5,image:'assets/Bubbaloo Tutti-Frutti - 0.5dh.png'},
    {id:'sucette-youpi',category:'bonbons',fr:'Sucette Youpi',ar:'مصاصة يوبي',sizeFr:'À la pièce',sizeAr:'بالحبة',price:0.5,image:'assets/Lollipop Youpi - 0.50dh.png'},
    {id:'gullon-zero-chip-choco',category:'biscuits',fr:'Gullón Zero Chip Choco',ar:'گويون زيرو كوكيز بالشكلاط',sizeFr:'Paquet',sizeAr:'علبة',price:16,image:'assets/Gullon Chip Choco - 16dh.png'},
    {id:'gullon-zero-gaufrettes-chocolat',category:'biscuits',fr:'Gullón Zero gaufrettes au chocolat',ar:'گويون زيرو گوفريت بالشكلاط',sizeFr:'Paquet',sizeAr:'علبة',price:16,image:'assets/gullon Chocolate Wafer - 16dh.png'},
    {id:'gullon-zero-fibre',category:'biscuits',fr:'Gullón Zero Fibre',ar:'گويون زيرو بالألياف',sizeFr:'Paquet',sizeAr:'علبة',price:12,image:'assets/Gullon Fibre - 12dh.png'},
    {id:'gullon-zero-sandwich-chocolat',category:'biscuits',fr:'Gullón Zero Sandwich chocolat',ar:'گويون زيرو بسكوي محشي بالشكلاط',sizeFr:'Paquet',sizeAr:'علبة',price:18,image:'assets/Gullon Sandwich - 18dh.png'},
    {id:'milka-caramel-biscuit',category:'biscuits',fr:'Milka caramel',ar:'ميلكا كراميل',sizeFr:'Paquet',sizeAr:'علبة',price:12,image:'assets/Milka Caramel - 12dh.png'},
    {id:'milka-oreo-biscuit',category:'biscuits',fr:'Milka Oreo',ar:'ميلكا أوريو',sizeFr:'Paquet',sizeAr:'علبة',price:12,image:'assets/Milka Oreo - 12dh.png'},
    {id:'prince-chocolat',category:'biscuits',fr:'Prince chocolat',ar:'برانس بالشكلاط',sizeFr:'Paquet',sizeAr:'علبة',price:16,image:'assets/Principe_16dh.png'},
    {id:'gullon-mega-duo-vanille',category:'biscuits',fr:'Gullón Mega Duo vanille',ar:'گويون ميگا ديو فاني',sizeFr:'Paquet',sizeAr:'علبة',price:20,image:'assets/mega duo vanilla - 20dh.png'},
    {id:'twix-50g',category:'biscuits',fr:'Twix',ar:'تويكس',sizeFr:'Paquet',sizeAr:'علبة',price:8,image:'assets/Twix 50G - 8dh.png'},
    {id:'snickers-biscuit',category:'biscuits',fr:'Snickers',ar:'سنيكرز',sizeFr:'Paquet',sizeAr:'علبة',price:8,image:'assets/Snickers - 8dh.png'},
    {id:'mars-biscuit',category:'biscuits',fr:'Mars',ar:'مارس',sizeFr:'Paquet',sizeAr:'علبة',price:8,image:'assets/Mars - 8dh.png'},
    {id:'kitkat-biscuit',category:'biscuits',fr:'KitKat',ar:'كيت كات',sizeFr:'Paquet',sizeAr:'علبة',price:8,image:'assets/Kitkat - 8dh.png'},
    {id:'maltesers',category:'biscuits',fr:'Maltesers',ar:'مالتيزرز',sizeFr:'Paquet',sizeAr:'علبة',price:8,image:'assets/Maltesers - 8dh.png'},
    {id:'maruja-cacao',category:'biscuits',fr:'Maruja cacao',ar:'ماروخا بالكاكاو',sizeFr:'Paquet',sizeAr:'علبة',price:16,image:'assets/Maruja - 16dh.png'},
    {id:'henrys-biscuit',category:'biscuits',fr:'Henry’s',ar:'هنريس',sizeFr:'À la pièce',sizeAr:'بالحبة',price:3,image:"assets/Henry's - 3dh.png"},
    {id:'golden-xxl',category:'biscuits',fr:'Golden XXL',ar:'گولدن',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:'assets/Golden XXL - 2dh.png'},
    {id:'craks-choco-max',category:'biscuits',fr:'Crak’s Choco Max',ar:'كراكس شوكو ماكس',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:"assets/Crak's - 2dh.png"},
    {id:'eyoo-cover',category:'biscuits',fr:'Eyoo Cover',ar:'إيو كوفر',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:"assets/eyo'o - 2dh.png"},
    {id:'king-cookies',category:'biscuits',fr:'King Cookies',ar:'كينگ كوكيز',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:'assets/King Cookies - 2dh.jpg.png'},
    {id:'pauz',category:'biscuits',fr:'Pauz',ar:'پوز',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:'assets/Pauz-2dh.png'},
    {id:'petit-beurre',category:'biscuits',fr:'Petit Beurre',ar:'پتي بور',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:'assets/petit beurre - 2dh.png'},
    {id:'tagger-vibes',category:'biscuits',fr:'Tagger Vibes',ar:'تاگير',sizeFr:'Paquet',sizeAr:'علبة',price:2,image:'assets/tagger vibes - 2dh.png'},
    {id:'capri-choco',category:'biscuits',fr:'Capri Choco',ar:'كابري',sizeFr:'À la pièce',sizeAr:'بالحبة',price:2,image:'assets/Be Max - 2dh.png'},
    {id:'boscalios-chili',category:'chips',fr:'Buscalios - Chili',ar:'بوسكاليوس - حار',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:4,image:'assets/Buscalios - Chili.png',hideSize:true},
    {id:'boscalios-bbq',category:'chips',fr:'Buscalios - BBQ',ar:'بوسكاليوس - باربكيو',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:4,image:'assets/Buscalios - BBQ.png',hideSize:true},
    {id:'onduladas-campesinas',category:'chips',fr:'Onduladas Campesinas',ar:'أوندولاداس كامبيسيناس',sizeFr:'Paquet 30 g',sizeAr:'كيس 30 غ',listingFr:'Paquet',listingAr:'كيس',price:4,image:'assets/Onduladas Campesinas.png',hideSize:true},
    {id:'onduladas-originales',category:'chips',fr:'Onduladas Originales',ar:'أوندولاداس أوريجيناليس',sizeFr:'Paquet 30 g',sizeAr:'كيس 30 غ',listingFr:'Paquet',listingAr:'كيس',price:4,image:'assets/Onduladas Originales.png',hideSize:true},
    {id:'cheetos-pelotazos',category:'chips',fr:'Cheetos Pelotazos',ar:'شيتوس بيلوتازوس',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:18,image:'assets/Cheetos Pelotazos.png',hideSize:true},
    {id:'doritos-chilli',category:'chips',fr:'Doritos Chilli',ar:'دوريتوس تشيلي',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:18,image:'assets/Doritos - Chilli.png',hideSize:true},
    {id:'pringles-barbecue',category:'chips',fr:'Pringles Barbecue',ar:'برينغلز باربكيو',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:11,image:'assets/Pringles Barbeque.png',hideSize:true},
    {id:'pringles-hot-spicy',category:'chips',fr:'Pringles Hot & Spicy',ar:'برينغلز حار ومتبل',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:11,image:'assets/Pringles Hot & Spicy.png',hideSize:true},
    {id:'pringles-sour-cream-onion',category:'chips',fr:'Pringles Sour Cream & Onion',ar:'برينغلز كريمة حامضة وبصل',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:11,image:'assets/Pringles Sour Cream & Onion.png',hideSize:true},
    {id:'takis-intense-nacho',category:'chips',fr:'Takis Intense Nacho',ar:'تاكيس إنتنس ناتشو',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:18,image:'assets/Takis Intense Nacho.png',hideSize:true},
    {id:'takis-queso-volcano',category:'chips',fr:'Takis Queso Volcano',ar:'تاكيس كيسو فولكانو',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:18,image:'assets/Takis Queso Volcano.png',hideSize:true},
    {id:'takis-fuego',category:'chips',fr:'Takis Fuego',ar:'تاكيس فويغو',sizeFr:'Paquet',sizeAr:'كيس',listingFr:'Paquet',listingAr:'كيس',price:18,image:'assets/Takis Fuego.png',hideSize:true},
    {id:'magnum-double-caramel',category:'glaces',fr:'Magnum double caramel',ar:'ماݣنوم دوبل كراميل',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:23,image:'assets/Magnum Double Caramel 23dh.png',hideSize:true},
    {id:'magnum-double-chocolat',category:'glaces',fr:'Magnum double chocolat',ar:'ماݣنوم دوبل شكلاط',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:22,image:'assets/Magnum Double Chocolate 22dh.png',hideSize:true},
    {id:'kitkat',category:'glaces',fr:'KitKat',ar:'كيت كات',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:18,image:'assets/Kitkat 18dh.png',hideSize:true},
    {id:'milka-vanille-chocolat',category:'glaces',fr:'Milka vanille et chocolat',ar:'ميلكا فاني وشكلاط',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:18,image:'assets/Milka Vanilla & Chocolate Swirl 18dh.png',hideSize:true},
    {id:'snickers',category:'glaces',fr:'Snickers',ar:'سنيكرز',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:18,image:'assets/Snickers 18dh.png',hideSize:true},
    {id:'titan-caramel',category:'glaces',fr:'Titan caramel',ar:'تيتان كراميل',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:13,image:'assets/Titan Caramel 13dh.png',hideSize:true},
    {id:'titan-fruits-exotiques',category:'glaces',fr:'Titan fruits exotiques',ar:'تيتان فواكه استوائية',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:13,image:'assets/Titan Fruits Exotiques-13-mad.png',hideSize:true},
    {id:'titan-pistache',category:'glaces',fr:'Titan pistache',ar:'تيتان بيستاش',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:13,image:'assets/Titan Pistachio-13-mad.png',hideSize:true},
    {id:'titan-vanille',category:'glaces',fr:'Titan vanille',ar:'تيتان فاني',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:13,image:'assets/Titan Vanilla-13-mad.png',hideSize:true},
    {id:'kepos-vanille',category:'glaces',fr:'Kepos vanille',ar:'كيبوس فاني',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:6,image:'assets/Kepos Vanille 6dh.png',hideSize:true},
    {id:'super-pingouin-chocolat',category:'glaces',fr:'Super Pingouin chocolat',ar:'سوبر بينݣوان شكلاط',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:5,image:'assets/Super Pingouin Chocolate 5dh.png',hideSize:true},
    {id:'super-pingouin-vanille',category:'glaces',fr:'Super Pingouin vanille',ar:'سوبر بينݣوان فاني',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:5,image:'assets/Super Pingouin Vanilla 5dh.png',hideSize:true},
    {id:'surfy-citron',category:'glaces',fr:'Surfy citron',ar:'سورفي حامض',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:5,image:'assets/Surfy Citron 5dh.png',hideSize:true},
    {id:'surfy-fraise',category:'glaces',fr:'Surfy fraise',ar:'سورفي فريز',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:5,image:'assets/Surfy Fraise 5dh.png',hideSize:true},
    {id:'surfy-orange',category:'glaces',fr:'Surfy orange',ar:'سورفي ليمون',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:5,image:'assets/Surfy Orange 5dh.png',hideSize:true},
    {id:'henrys',category:'glaces',fr:'Henry’s',ar:'هنريز',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:3,image:"assets/Henry's 3dh.png",hideSize:true},
    {id:'kismo-mangue',category:'glaces',fr:'Kismo mangue',ar:'كيسمو مانݣا',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:3,image:'assets/Kismo Mango 3dh.png',hideSize:true},
    {id:'pingo-chocolat',category:'glaces',fr:'Pingo chocolat',ar:'بينݣو شكلاط',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:3,image:'assets/Pingo Chocolat 3dh.png',hideSize:true},
    {id:'pingo-fraise',category:'glaces',fr:'Pingo fraise',ar:'بينݣو فريز',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:3,image:'assets/Pingo Fraise 3dh.png',hideSize:true},
    {id:'pingo-vanille',category:'glaces',fr:'Pingo vanille',ar:'بينݣو فاني',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:3,image:'assets/Pingo Vanille 3dh.png',hideSize:true},
    {id:'flipo',category:'glaces',fr:'Flipo',ar:'فليبو',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:2,image:'assets/Flipo 2dh.png',hideSize:true},
    {id:'polo-fraise-banane',category:'glaces',fr:'Polo fraise-banane',ar:'بولو فريز وبنان',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:1,image:'assets/Polo Fraise Banane 1dh.png',hideSize:true},
    {id:'polo-orange-citron',category:'glaces',fr:'Polo orange-citron',ar:'بولو ليمون وحامض',sizeFr:'À la pièce',sizeAr:'بالحبة',listingFr:'À la pièce',listingAr:'بالحبة',price:1,image:'assets/Polo Oragne Citron 1dh.png',hideSize:true},
    {id:'ain-atlas-12x50cl',category:'drinks',fr:'Aïn Atlas',ar:'عين الأطلس',sizeFr:'12 × 50 cl',sizeAr:'12 × 50 سل',listingFr:'12 × 50 cl',listingAr:'12 × 50 سل',price:36,image:'assets/Ain Atlas Pack 12x50cl-36dh.png'},
    {id:'ain-saiss-5l',category:'drinks',fr:'Aïn Saïss',ar:'عين السايس',sizeFr:'5 L',sizeAr:'5 لتر',listingFr:'5 L',listingAr:'5 لتر',price:13,image:'assets/Ain Saiss-5L-13dh.png'},
    {id:'ain-ifrane-5l',category:'drinks',fr:'Aïn Ifrane',ar:'عين إفران',sizeFr:'5 L',sizeAr:'5 لتر',listingFr:'5 L',listingAr:'5 لتر',price:13,image:'assets/Ain-Ifrane-5L-13dh.png'},
    {id:'bahia-5l',category:'drinks',fr:'Bahia',ar:'باهية',sizeFr:'5 L',sizeAr:'5 لتر',listingFr:'5 L',listingAr:'5 لتر',price:12,image:'assets/Bahia 5l-12dh.png'},
    {id:'sidi-ali-12x33cl',category:'drinks',fr:'Sidi Ali',ar:'سيدي علي',sizeFr:'12 × 33 cl',sizeAr:'12 × 33 سل',listingFr:'12 × 33 cl',listingAr:'12 × 33 سل',price:24,image:'assets/Sidi Ali 12*33cl-24dh.png'},
    {id:'sidi-ali-4x2l',category:'drinks',fr:'Sidi Ali',ar:'سيدي علي',sizeFr:'4 × 2 L',sizeAr:'4 × 2 لتر',listingFr:'4 × 2 L',listingAr:'4 × 2 لتر',price:24,image:'assets/sidi ali pack 4x2l-24dh.png'},
    {id:'sidi-ali-6x1-5l',category:'drinks',fr:'Sidi Ali',ar:'سيدي علي',sizeFr:'6 × 1.5 L',sizeAr:'6 × 1.5 لتر',listingFr:'6 × 1.5 L',listingAr:'6 × 1.5 لتر',price:30,image:'assets/sidi ali pack 6x1.5l-30dh.png'},
    {id:'coca-classic-25cl',category:'drinks',fr:'Coca-Cola Classic',ar:'كوكا كولا كلاسيك',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:5.5,image:'assets/Coca-Cola Classic Can 25cl-5.50dh.png'},
    {id:'fanta-citron-25cl',category:'drinks',fr:'Fanta citron',ar:'فانتا ليمون',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:5.5,image:'assets/fanta-lemon-5.50dh-25cl.png'},
    {id:'hawai-25cl',category:'drinks',fr:'Hawaï',ar:'هواي',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:5.5,image:'assets/Hawai-5.50dh-25cl .png'},
    {id:'poms-25cl',category:'drinks',fr:'Poms',ar:'بومز',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:5.5,image:'assets/Poms Can 25 CL-5.50dh.png'},
    {id:'sprite-citron-25cl',category:'drinks',fr:'Sprite citron',ar:'سبرايت ليمون',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:5.5,image:'assets/Sprite Lemon Can 25 cl-5.50dh.png'},
    {id:'oulmes-fruits-rouges-25cl',category:'drinks',fr:'Oulmès fruits rouges',ar:'أولمس فواكه حمراء',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:9,image:'assets/oulmes-fruits-rouges.png'},
    {id:'oulmes-tropical-25cl',category:'drinks',fr:'Oulmès tropical',ar:'أولمس تروبيكال',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:9,image:'assets/oulmes-tropical.png'},
    {id:'oulmes-virgin-mojito-25cl',category:'drinks',fr:'Oulmès virgin mojito',ar:'أولمس فيرجن موهيتو',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:9,image:'assets/oulmes-virgin-mojito.png'},
    {id:'burn-25cl',category:'drinks',fr:'Burn',ar:'برن',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:12,image:'assets/burn-25cl__12dh.png'},
    {id:'hell-classic-25cl',category:'drinks',fr:'HELL Classic',ar:'هيل كلاسيك',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:12,image:'assets/HELL_Classic 25cl_12dh.png'},
    {id:'predator-25cl',category:'drinks',fr:'Predator',ar:'بريداتور',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:7,image:'assets/predator 7dh 25CL.png'},
    {id:'red-bull-25cl',category:'drinks',fr:'Red Bull',ar:'ريد بول',sizeFr:'25 cl',sizeAr:'25 سل',listingFr:'25 cl',listingAr:'25 سل',price:20,image:'assets/REDBULL 25CL-20dh.png'},
    {id:'valencia-orange-1l',category:'drinks',fr:'Valencia orange',ar:'فالنسيا برتقال',sizeFr:'1 L',sizeAr:'1 لتر',listingFr:'1 L',listingAr:'1 لتر',price:16,image:'assets/Juice Valencia Orange 1L-16dh.png'},
    {id:'valencia-orange-mangue-1l',category:'drinks',fr:'Valencia orange et mangue',ar:'فالنسيا برتقال ومانجو',sizeFr:'1 L',sizeAr:'1 لتر',listingFr:'1 L',listingAr:'1 لتر',price:16,image:'assets/Valencia Orange & Mango  1L-16dh.png'},
    {id:'valencia-ananas-1l',category:'drinks',fr:'Valencia ananas',ar:'فالنسيا أناناس',sizeFr:'1 L',sizeAr:'1 لتر',listingFr:'1 L',listingAr:'1 لتر',price:16,image:'assets/Valencia Pineapple  1L-16dh.png'},
    {id:'coca-1l',category:'drinks',fr:'Coca-Cola',ar:'كوكا كولا',sizeFr:'1 L',sizeAr:'1 لتر',listingFr:'1 L',listingAr:'1 لتر',price:8,image:'assets/coca-8dh-1l.png'},
    {id:'sprite-1l',category:'drinks',fr:'Sprite',ar:'سبرايت',sizeFr:'1 L',sizeAr:'1 لتر',listingFr:'1 L',listingAr:'1 لتر',price:8,image:'assets/sprite-8dh-1l.png'},
    {id:'hawai-tropical-1l',category:'drinks',fr:'Hawaï tropical',ar:'هواي تروبيكال',sizeFr:'1 L',sizeAr:'1 لتر',listingFr:'1 L',listingAr:'1 لتر',price:9,image:'assets/Tropical Hawaii 1l-9dh.png'}
  ]
};

// WhatsApp configuration. Use the number without + or spaces.
const WHATSAPP_NUMBER = '212606688000';
const WHATSAPP_CATALOG = `https://wa.me/c/${WHATSAPP_NUMBER}`;
const BASKET_KEY = 'moul-zri3a-basket-v1';
const THEME_KEY = 'moul-zri3a-theme';
const DELIVERY_MINIMUM = 25;
const DELIVERY_FEE = 5;
const FREE_DELIVERY_THRESHOLD = 50;
// The public address of the site. Change it here if you get your own domain.
const SITE_URL = 'https://moulzri3a.vercel.app';
// Leave this as false. scripts/build.mjs changes it to true in the published copy,
// which uses clean page addresses and the smaller WebP images made by the build.
const IS_BUILD = false;
// Shop actions sent to Microsoft Clarity (filter recordings by them). Does nothing during the build.
function track(name, tags = {}) {
  try {
    if (typeof window.clarity !== 'function') return;
    window.clarity('event', name);
    Object.entries(tags).forEach(([key, value]) => window.clarity('set', key, String(value)));
  } catch {}
}
const isArabicPath = /^\/ar(\/|$)/.test(location.pathname);
let language = isArabicPath || new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'fr';
let productQuantity = 1;
let previousProductId = null;

const views = {
  home: document.querySelector('#home-view'),
  category: document.querySelector('#category-view'),
  product: document.querySelector('#product-view'),
  basket: document.querySelector('#basket-view'),
  notFound: document.querySelector('#not-found-view')
};
const t = (french, arabic) => language === 'ar' ? arabic : french;
const nameOf = (item) => item[language];
const sizeOf = (product) => product[language === 'ar' ? 'sizeAr' : 'sizeFr'];
const money = (amount) => `${amount} ${language === 'ar' ? 'درهم' : 'MAD'}`;
const categoryById = (id) => catalog.categories.find(item => item.id === id);
const productById = (id) => catalog.products.find(item => item.id === id);
// Public addresses: French at /..., Arabic at /ar/...
const publicPath = (params = {}, lang = language) => {
  const path = params.category ? `/category/${encodeURIComponent(params.category)}`
    : params.product ? `/product/${encodeURIComponent(params.product)}`
      : params.basket ? '/basket'
        : params.section === 'categories' ? '/categories' : '/';
  if (lang !== 'ar') return path;
  return path === '/' ? '/ar' : `/ar${path}`;
};
const routeUrl = (params = {}, lang = language) => {
  if (IS_BUILD) return publicPath(params, lang);
  // Without a build (Live Server or opening the file), everything stays on index.html.
  const query = new URLSearchParams();
  if (lang === 'ar') query.set('lang', 'ar');
  Object.entries(params).forEach(([key, value]) => query.set(key, value));
  const search = query.toString();
  return search ? `?${search}` : './';
};
const categoryLink = (id) => routeUrl({category: id});
const productLink = (id) => routeUrl({product: id});
const displayImage = (path) => encodeURI(IS_BUILD ? `/${path.replace(/\.(png|jpe?g)$/i, '.webp')}` : path);
const imageOf = (product) => displayImage(product.image || categoryById(product.category).image);
const clampQuantity = (value) => Math.max(1, Math.min(99, Math.trunc(Number(value) || 1)));

// The basket is kept in this browser. No customer accounts or server are needed.
function readBasket() {
  try {
    const saved = JSON.parse(localStorage.getItem(BASKET_KEY) || '[]');
    return Array.isArray(saved)
      ? saved.filter(item => productById(item.id)).map(item => ({id: item.id, quantity: clampQuantity(item.quantity)}))
      : [];
  } catch { return []; }
}
function saveBasket(items) {
  try { localStorage.setItem(BASKET_KEY, JSON.stringify(items)); }
  catch { alert(t('Le panier ne peut pas être enregistré dans ce navigateur.', 'تعذر حفظ السلة فهاد المتصفح.')); }
  updateBasketCount();
}
function addToBasket(id, quantity) {
  const items = readBasket();
  const existing = items.find(item => item.id === id);
  if (existing) existing.quantity = clampQuantity(existing.quantity + quantity);
  else items.push({id, quantity: clampQuantity(quantity)});
  saveBasket(items);
}
function changeBasketQuantity(id, quantity) {
  const items = readBasket();
  const item = items.find(entry => entry.id === id);
  if (item) item.quantity = clampQuantity(quantity);
  saveBasket(items);
}
function removeFromBasket(id) { saveBasket(readBasket().filter(item => item.id !== id)); }
function basketCount() { return readBasket().reduce((sum, item) => sum + item.quantity, 0); }
function updateBasketCount() { document.querySelector('#basket-count').textContent = basketCount(); }
function updateProductCardControls(id) {
  const quantity = readBasket().find(item => item.id === id)?.quantity || 0;
  document.querySelectorAll(`.product-card[data-id="${id}"]`).forEach(card => {
    card.classList.toggle('has-quantity', quantity > 0);
  });
  document.querySelectorAll(`.product-card[data-id="${id}"] .card-add-control`).forEach(actions => {
    const product = productById(id);
    actions.innerHTML = quantity
      ? `<div class="card-quantity" aria-label="${t('Quantité dans le panier', 'الكمية فالسلة')}">
          <button type="button" data-action="card-minus" aria-label="${t('Diminuer', 'نقص')}">−</button>
          <span aria-live="polite">${quantity}</span>
          <button type="button" data-action="card-plus" aria-label="${t('Augmenter', 'زيد')}">+</button>
        </div>`
      : `<button class="card-add-button" type="button" data-action="card-add" aria-label="${t('Ajouter', 'أضف')} ${nameOf(product)}">+</button>`;
  });
}
function itemTotal(product, quantity) { return product.price * quantity; }
function basketTotal(items = readBasket()) {
  return items.reduce((sum, item) => sum + itemTotal(productById(item.id), item.quantity), 0);
}
function deliveryDetails(subtotal) {
  const eligible = subtotal >= DELIVERY_MINIMUM;
  const fee = eligible && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
  return {eligible, fee, total: subtotal + fee};
}
function deliveryLine(details) {
  if (!details.eligible) return t('Livraison : indisponible', 'التوصيل: غير متاح');
  return details.fee ? t(`Livraison : ${money(details.fee)}`, `التوصيل: ${money(details.fee)}`) : t('Livraison : gratuite', 'التوصيل: مجاني');
}

// WhatsApp opens with a draft message. The customer still has to press Send.
function whatsappLink(message) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`; }
function orderLine(product, quantity) {
  return `• ${nameOf(product)} — ${sizeOf(product)} — ${quantity} × ${money(product.price)} = ${money(itemTotal(product, quantity))}`;
}
function buyNowMessage(product, quantity) {
  const subtotal = itemTotal(product, quantity);
  const delivery = deliveryDetails(subtotal);
  const line = orderLine(product, quantity);
  return t(`Bonjour, je voudrais commander :\n${line}\n\nSous-total : ${money(subtotal)}\n${deliveryLine(delivery)}\nTotal avec livraison : ${money(delivery.total)}\nEst-ce disponible ?`,
           `سلام، بغيت نطلب:\n${line}\n\nالمجموع قبل التوصيل: ${money(subtotal)}\n${deliveryLine(delivery)}\nالمجموع مع التوصيل: ${money(delivery.total)}\nواش متوفر؟`);
}
function basketMessage() {
  const items = readBasket();
  const lines = items.map(item => {
    const product = productById(item.id);
    return orderLine(product, item.quantity);
  }).join('\n');
  const subtotal = basketTotal(items);
  const delivery = deliveryDetails(subtotal);
  return t(`Bonjour, je voudrais commander ces produits :\n${lines}\n\nSous-total : ${money(subtotal)}\n${deliveryLine(delivery)}\nTotal avec livraison : ${money(delivery.total)}\nMerci de confirmer leur disponibilité.`,
           `سلام، بغيت نطلب هاد المنتوجات:\n${lines}\n\nالمجموع قبل التوصيل: ${money(subtotal)}\n${deliveryLine(delivery)}\nالمجموع مع التوصيل: ${money(delivery.total)}\nعافاك أكد ليا التوفر.`);
}


// Translate the text already written in index.html.
function updateSharedText() {
  document.documentElement.lang = language;
  document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-fr]').forEach(element => {
    element.innerHTML = element.dataset[language];
  });
  document.querySelectorAll('#whatsapp-catalog, #mobile-whatsapp-catalog').forEach(link => { link.href = WHATSAPP_CATALOG; });
  document.querySelector('#home-link').href = routeUrl();
  document.querySelector('#footer-home-link').href = routeUrl();
  document.querySelectorAll('#categories-link, #mobile-categories-link').forEach(link => { link.href = routeUrl({section: 'categories'}); });
  // Published pages only contain the view they need, so these links may be absent.
  document.querySelectorAll('#categories-cta, #not-found-link').forEach(link => { link.href = routeUrl({section: 'categories'}); });
  document.querySelector('#basket-link').href = routeUrl({basket: '1'});
  const productRequestLink = document.querySelector('#product-request-link');
  if (productRequestLink) productRequestLink.href = whatsappLink(t(
    "Bonjour, je n'ai pas trouvé le produit que je cherche. Pouvez-vous me renseigner ?",
    'سلام، ما لقيتش المنتوج اللي كنقلب عليه. واش تقدروا تعاونوني؟'
  ));
  updateThemeButton();
  document.querySelector('#year').textContent = new Date().getFullYear();
  updateBasketCount();
}
function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const label = isDark
    ? t('Activer le mode clair', 'تفعيل الوضع الفاتح')
    : t('Activer le mode sombre', 'تفعيل الوضع الداكن');
  const button = document.querySelector('#theme-button');
  button.textContent = isDark ? '☀' : '☾';
  button.setAttribute('aria-label', label);
  button.title = label;
}
function updateLanguageLink(params) {
  const otherLanguage = language === 'fr' ? 'ar' : 'fr';
  const link = document.querySelector('#language-button');
  link.textContent = otherLanguage === 'ar' ? 'العربية' : 'Français';
  link.href = routeUrl(params, otherLanguage);
  link.lang = otherLanguage;
  link.hreflang = otherLanguage;
}

// Everything search engines and link previews read: title, description, links and structured data.
function setHeadTag(tag, key, value, attributes) {
  let element = document.head.querySelector(`${tag}[${key}="${value}"]`);
  if (!element) {
    element = document.createElement(tag);
    element.setAttribute(key, value);
    document.head.append(element);
  }
  Object.entries(attributes).forEach(([name, content]) => element.setAttribute(name, content));
}
const absoluteUrl = (path) => new URL(encodeURI(path), `${SITE_URL}/`).href;
// Some products share a name, so include the size when it has a number (50 g, 1 L...).
const fullNameOf = (product) => /\d/.test(sizeOf(product)) ? `${nameOf(product)} ${sizeOf(product)}` : nameOf(product);

function seoFor(view, params) {
  const brand = t('Moul Zri3a', 'مول الزريعة');
  if (view === 'category') {
    const category = categoryById(params.category);
    const products = catalog.products.filter(item => item.category === category.id);
    const examples = [...new Set(products.map(nameOf))].slice(0, 4).join(t(', ', '، '));
    const lowest = money(Math.min(...products.map(item => item.price)));
    return {
      title: `${nameOf(category)} - ${t('livraison à Salé', 'التوصيل فسلا')} - ${brand}`,
      description: t(
        `${nameOf(category)} dès ${lowest} chez Moul Zri3a : ${examples}... ${products.length} produits à commander sur WhatsApp.`,
        `${nameOf(category)} ابتداءً من ${lowest} عند مول الزريعة: ${examples}... ${products.length} منتوج، طلب عبر واتساب.`
      )
    };
  }
  if (view === 'product') {
    const product = productById(params.product);
    const category = categoryById(product.category);
    const price = money(product.price);
    return {
      title: `${fullNameOf(product)} ${t('à', 'بـ')} ${price} - ${nameOf(category)} - ${brand}`,
      description: t(
        `${fullNameOf(product)} à ${price} chez Moul Zri3a. Rayon ${nameOf(category)}. Commandez sur WhatsApp, livraison à Salé dès ${money(DELIVERY_MINIMUM)} de commande.`,
        `${fullNameOf(product)} بـ ${price} عند مول الزريعة. ${nameOf(category)}. طلب عبر واتساب، التوصيل فسلا ابتداءً من ${money(DELIVERY_MINIMUM)} ديال الطلب.`
      ),
      image: product.image
    };
  }
  if (view === 'basket') return {title: `${t('Panier', 'السلة')} - ${brand}`, description: t('Votre panier Moul Zri3a.', 'السلة ديالك عند مول الزريعة.'), noindex: true};
  if (view === 'notFound') return {title: `${t('Page introuvable', 'الصفحة ما كايناش')} - ${brand}`, description: t('Cette page n’existe pas.', 'هاد الصفحة ما كايناش.'), noindex: true};
  return {
    title: t('Moul Zri3a - Zri3a, fruits secs, bonbons et snacks à Salé', 'مول الزريعة - زريعة، فواكه جافة، حلوى وسناكس فسلا'),
    socialTitle: t('Moul Zri3a - La petite pause croquante, à la marocaine', 'مول الزريعة - التگرميلة اللي كتعجبنا، على الطريقة المغربية'),
    description: t(
      'Zri3a, fruits secs, bonbons, biscuits, chips, boissons et glaces chez Moul Zri3a. Commandez sur WhatsApp, livraison à Salé.',
      'الزريعة، الفواكه الجافة، الحلوى، البسكويت، الشيبس، المشروبات والكلاص عند مول الزريعة. طلب عبر واتساب، التوصيل فسلا.'
    )
  };
}

// Structured data only repeats facts already shown on the site.
function structuredData(view, params, url, seo) {
  const storeId = `${SITE_URL}/#store`;
  const websiteId = `${SITE_URL}/#website`;
  if (view === 'home') return [
    {
      '@type': 'Store', '@id': storeId, name: 'Moul Zri3a', alternateName: 'مول الزريعة', url: `${SITE_URL}/`,
      logo: absoluteUrl('assets/favicon.svg'), image: absoluteUrl('assets/social-preview.jpg'),
      telephone: `+${WHATSAPP_NUMBER}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: t('Rés. Halima 1, Imm. 19, Mag. 2', 'إقامة حليمة 1، عمارة 19، محل 2'),
        addressLocality: t('Salé', 'سلا'), addressCountry: 'MA'
      },
      areaServed: {'@type': 'City', name: t('Salé', 'سلا')},
      contactPoint: {'@type': 'ContactPoint', telephone: `+${WHATSAPP_NUMBER}`, contactType: 'customer service', availableLanguage: ['fr', 'ar']}
    },
    {
      '@type': 'WebSite', '@id': websiteId, name: 'Moul Zri3a', alternateName: 'مول الزريعة',
      url: `${SITE_URL}/`, inLanguage: ['fr', 'ar'], publisher: {'@id': storeId}
    }
  ];
  if (view !== 'category' && view !== 'product') return [];

  const product = view === 'product' ? productById(params.product) : null;
  const category = categoryById(product ? product.category : params.category);
  const trail = [
    [t('Accueil', 'الرئيسية'), absoluteUrl(publicPath())],
    [nameOf(category), absoluteUrl(publicPath({category: category.id}))]
  ];
  if (product) trail.push([fullNameOf(product), url]);
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, item], index) => ({'@type': 'ListItem', position: index + 1, name, item}))
  };
  if (product) return [breadcrumbs, {
    '@type': 'Product', '@id': `${url}#product`, name: fullNameOf(product), description: seo.description, url,
    image: absoluteUrl(product.image || category.image), sku: product.id, category: nameOf(category),
    offers: {'@type': 'Offer', url, price: product.price, priceCurrency: 'MAD', seller: {'@type': 'Organization', '@id': storeId, name: 'Moul Zri3a'}}
  }];
  return [breadcrumbs, {
    '@type': 'CollectionPage', '@id': url, url, name: nameOf(category), description: seo.description,
    inLanguage: language, isPartOf: {'@id': websiteId},
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: catalog.products.filter(item => item.category === category.id).map((item, index) => ({
        '@type': 'ListItem', position: index + 1, name: fullNameOf(item), url: absoluteUrl(publicPath({product: item.id}))
      }))
    }
  }];
}

function updateSeo(view, params) {
  const seo = seoFor(view, params);
  // /categories shows the homepage, so search engines should treat them as one page.
  const pageParams = view === 'home' ? {} : params;
  const url = absoluteUrl(publicPath(pageParams));
  const socialTitle = seo.socialTitle || seo.title;
  document.title = seo.title;
  setHeadTag('meta', 'name', 'description', {content: seo.description});
  setHeadTag('meta', 'name', 'robots', {content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'});
  document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach(link => link.remove());
  if (!seo.noindex) {
    setHeadTag('link', 'rel', 'canonical', {href: url});
    [['fr', 'fr'], ['ar', 'ar'], ['x-default', 'fr']].forEach(([hreflang, lang]) => {
      setHeadTag('link', 'hreflang', hreflang, {rel: 'alternate', href: absoluteUrl(publicPath(pageParams, lang))});
    });
  }
  setHeadTag('meta', 'property', 'og:title', {content: socialTitle});
  setHeadTag('meta', 'property', 'og:description', {content: seo.description});
  setHeadTag('meta', 'property', 'og:url', {content: url});
  setHeadTag('meta', 'property', 'og:locale', {content: t('fr_MA', 'ar_MA')});
  setHeadTag('meta', 'property', 'og:locale:alternate', {content: t('ar_MA', 'fr_MA')});
  setHeadTag('meta', 'name', 'twitter:title', {content: socialTitle});
  setHeadTag('meta', 'name', 'twitter:description', {content: seo.description});
  if (seo.image) {
    setHeadTag('meta', 'property', 'og:image', {content: absoluteUrl(seo.image)});
    setHeadTag('meta', 'property', 'og:image:alt', {content: fullNameOf(productById(params.product))});
    setHeadTag('meta', 'name', 'twitter:image', {content: absoluteUrl(seo.image)});
    // The fixed 1200 x 630 size only describes the default preview image.
    document.head.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]').forEach(tag => tag.remove());
  }
  document.querySelector('#structured-data')?.remove();
  const graph = structuredData(view, params, url, seo);
  if (graph.length) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data';
    script.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c');
    document.head.append(script);
  }
}
function breadcrumb(parts) {
  return `<a href="${routeUrl()}">${t('Accueil', 'الرئيسية')}</a>${parts.map(part => `<span>/</span>${part}`).join('')}`;
}
function productCard(product) {
  const quantity = readBasket().find(item => item.id === product.id)?.quantity || 0;
  return `<article class="product-card${quantity ? ' has-quantity' : ''}${product.category === 'drinks' ? ' image-fit-contain' : ''}" data-id="${product.id}">
    <a class="product-card-link" href="${productLink(product.id)}">
      <img src="${imageOf(product)}" alt="${fullNameOf(product)}" loading="lazy">
      <span class="card-content"><h3>${nameOf(product)}</h3><p>${product[language === 'ar' ? 'listingAr' : 'listingFr'] || sizeOf(product)}</p></span>
    </a>
    <div class="price-line"><span>${money(product.price)}</span><span class="card-add-control">${quantity
      ? `<div class="card-quantity" aria-label="${t('Quantité dans le panier', 'الكمية فالسلة')}">
          <button type="button" data-action="card-minus" aria-label="${t('Diminuer', 'نقص')}">−</button>
          <span aria-live="polite">${quantity}</span>
          <button type="button" data-action="card-plus" aria-label="${t('Augmenter', 'زيد')}">+</button>
        </div>`
      : `<button class="card-add-button" type="button" data-action="card-add" aria-label="${t('Ajouter', 'أضف')} ${nameOf(product)}">+</button>`}
    </span></div>
  </article>`;
}
function renderHome() {
  document.querySelector('#category-grid').innerHTML = catalog.categories.map(category => `
    <a class="category-tile" href="${categoryLink(category.id)}">
      <span class="category-icon" aria-hidden="true">${category.icon}</span>
      <span><h3>${nameOf(category)}</h3><small>${category[language === 'ar' ? 'descriptionAr' : 'descriptionFr']}</small></span>
      <span class="round-arrow" aria-hidden="true">↗</span>
    </a>`).join('');
}
function renderCategory(id) {
  const category = categoryById(id);
  if (!category) return false;
  const products = catalog.products.filter(product => product.category === id);
  document.querySelector('#category-title').textContent = nameOf(category);
  document.querySelector('#category-description').textContent = category[language === 'ar' ? 'descriptionAr' : 'descriptionFr'];
  const categoryImage = document.querySelector('#category-image');
  categoryImage.hidden = !category.image;
  categoryImage.removeAttribute('src');
  categoryImage.alt = category.image ? nameOf(category) : '';
  document.querySelector('.category-banner').classList.toggle('no-image', !category.image);
  if (category.image) categoryImage.src = displayImage(category.image);
  document.querySelector('#product-count').textContent = `${products.length} ${t('produits', 'منتوجات')}`;
  document.querySelector('#category-pills').innerHTML = catalog.categories.map(item =>
    `<a class="${item.id === id ? 'active' : ''}" href="${categoryLink(item.id)}">${nameOf(item)}</a>`
  ).join('');
  document.querySelector('#category-products').innerHTML = products.map(productCard).join('');
  return true;
}
function renderProduct(id) {
  const product = productById(id);
  if (!product) return false;
  if (previousProductId !== id) productQuantity = 1;
  previousProductId = id;
  const category = categoryById(product.category);
  document.querySelector('#product-breadcrumb').innerHTML = breadcrumb([
    `<a href="${categoryLink(category.id)}">${nameOf(category)}</a>`,
    `<strong>${nameOf(product)}</strong>`
  ]);
  document.querySelector('#product-image').src = imageOf(product);
  document.querySelector('#product-image').classList.toggle('image-fit-contain', product.category === 'drinks');
  document.querySelector('#product-image').alt = fullNameOf(product);
  document.querySelector('#product-category').textContent = nameOf(category);
  document.querySelector('#product-title').textContent = nameOf(product);
  const productSize = document.querySelector('#product-size');
  productSize.hidden = Boolean(product.hideSize);
  productSize.textContent = product.hideSize ? '' : sizeOf(product);
  document.querySelector('#product-price').textContent = money(product.price);
  document.querySelector('#product-format').textContent = sizeOf(product);
  document.querySelector('#product-quantity').value = productQuantity;
  document.querySelector('#buy-now').dataset.id = id;
  document.querySelector('#add-basket').dataset.id = id;
  document.querySelector('#product-status').textContent = '';
  document.querySelector('#related-products').innerHTML = catalog.products
    .filter(item => item.category === product.category && item.id !== id)
    .map(productCard).join('');
  return true;
}
function renderBasket() {
  document.querySelector('#basket-breadcrumb').innerHTML = breadcrumb([`<strong>${t('Panier', 'السلة')}</strong>`]);
  const items = readBasket();
  const list = document.querySelector('#basket-items');
  const summary = document.querySelector('#basket-summary');
  summary.hidden = items.length === 0;
  if (!items.length) {
    list.innerHTML = `<div class="empty-basket"><h2>${t('Votre panier est vide', 'السلة فارغة')}</h2>
      <p>${t('Choisissez des produits pour préparer votre demande.', 'اختار منتوجات باش توجد الطلب ديالك.')}</p>
      <a class="dark-button" href="${routeUrl({section: 'categories'})}">${t('Voir les catégories', 'شوف الفئات')}</a></div>`;
    return;
  }
  list.innerHTML = items.map(item => {
    const product = productById(item.id);
    const total = itemTotal(product, item.quantity);
    return `<div class="basket-line" data-id="${item.id}"><img src="${imageOf(product)}" alt="${fullNameOf(product)}">
      <div><h2><a href="${productLink(item.id)}">${nameOf(product)}</a></h2>
      <p>${sizeOf(product)} · ${money(product.price)}</p><div class="line-actions">
      <div class="quantity"><button type="button" data-action="basket-minus" aria-label="${t('Diminuer', 'نقص')}">−</button>
      <input type="number" min="1" max="99" value="${item.quantity}" inputmode="numeric" aria-label="${t('Quantité', 'الكمية')}">
      <button type="button" data-action="basket-plus" aria-label="${t('Augmenter', 'زيد')}">+</button></div>
      <button class="remove-button" type="button" data-action="remove">${t('Retirer', 'حيد')}</button>
      </div></div><strong class="line-total">${money(total)}</strong></div>`;
  }).join('');
  document.querySelector('#summary-count').textContent = basketCount();
  const subtotal = basketTotal(items);
  const delivery = deliveryDetails(subtotal);
  document.querySelector('#summary-subtotal').textContent = money(subtotal);
  document.querySelector('#summary-delivery').textContent = !delivery.eligible
    ? t('Indisponible', 'غير متاح')
    : delivery.fee ? money(delivery.fee) : t('Gratuite', 'مجاني');
  document.querySelector('#summary-total').textContent = money(delivery.total);
  document.querySelector('#confirm-order').disabled = !delivery.eligible;
  document.querySelector('#basket-status').textContent = delivery.eligible
    ? ''
    : t(`Minimum de commande pour la livraison : ${money(DELIVERY_MINIMUM)}.`, `الحد الأدنى للطلب والتوصيل هو ${money(DELIVERY_MINIMUM)}.`);
}
function route() {
  // Published pages use clean addresses; only the local preview reads pages from the query.
  const params = new URLSearchParams(IS_BUILD ? '' : location.search);
  const categoryPath = location.pathname.match(/\/category\/([^/]+)\/?$/);
  const productPath = location.pathname.match(/\/product\/([^/]+)\/?$/);
  const categoryId = categoryPath ? decodeURIComponent(categoryPath[1]) : params.get('category');
  const productId = productPath ? decodeURIComponent(productPath[1]) : params.get('product');
  const path = location.pathname.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/';
  const showBasket = path === '/basket' || params.has('basket');
  const showCategories = path === '/categories' || params.get('section') === 'categories';
  const unknownPath = IS_BUILD && !['/', '/categories'].includes(path);
  updateSharedText();
  let selected = 'home';
  let pageParams = {};
  if (categoryId) {
    selected = renderCategory(categoryId) ? 'category' : 'notFound';
    if (selected === 'category') pageParams = {category: categoryId};
  } else if (productId) {
    selected = renderProduct(productId) ? 'product' : 'notFound';
    if (selected === 'product') track('view_product', {product: productId});
    if (selected === 'product') pageParams = {product: productId};
  } else if (showBasket) {
    renderBasket();
    selected = 'basket';
    track('view_basket', {basket_items: readBasket().length});
    pageParams = {basket: '1'};
  } else if (unknownPath) selected = 'notFound';
  else {
    renderHome();
    if (showCategories) pageParams = {section: 'categories'};
  }
  updateLanguageLink(pageParams);
  updateSeo(selected, pageParams);
  // Published pages only contain their own view.
  Object.entries(views).forEach(([name, element]) => { if (element) element.hidden = name !== selected; });
  if (showCategories) requestAnimationFrame(() => document.querySelector('#categories').scrollIntoView());
  else window.scrollTo(0, 0);
}

// Button clicks update quantity, basket, or open WhatsApp.
document.querySelector('main').addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'card-add' || action === 'card-plus' || action === 'card-minus') {
    const id = button.closest('.product-card')?.dataset.id;
    if (!id) return;
    const quantity = readBasket().find(item => item.id === id)?.quantity || 0;
    if (action === 'card-minus' && quantity <= 1) { removeFromBasket(id); track('remove_from_basket', {product: id}); }
    else if (action === 'card-minus') changeBasketQuantity(id, quantity - 1);
    else { addToBasket(id, 1); track('add_to_basket', {product: id}); }
    updateProductCardControls(id);
  } else if (action === 'product-plus' || action === 'product-minus') {
    productQuantity = clampQuantity(productQuantity + (action === 'product-plus' ? 1 : -1));
    document.querySelector('#product-quantity').value = productQuantity;
  } else if (action === 'buy-now') {
    const product = productById(button.dataset.id);
    const subtotal = itemTotal(product, productQuantity);
    if (!deliveryDetails(subtotal).eligible) {
      track('below_minimum', {product: product.id});
      document.querySelector('#product-status').textContent = t(
        `Minimum de commande pour la livraison : ${money(DELIVERY_MINIMUM)}.`,
        `الحد الأدنى للطلب والتوصيل هو ${money(DELIVERY_MINIMUM)}.`
      );
      return;
    }
    track('order_whatsapp', {order_type: 'buy_now', product: product.id, order_value_mad: subtotal});
    location.href = whatsappLink(buyNowMessage(product, productQuantity));
  } else if (action === 'add-basket') {
    addToBasket(button.dataset.id, productQuantity);
    track('add_to_basket', {product: button.dataset.id});
    document.querySelector('#product-status').innerHTML = `${t('Ajouté au panier.', 'تزاد للسلة.')} <a href="${routeUrl({basket: '1'})}">${t('Voir le panier →', 'شوف السلة ←')}</a>`;
  } else if (action === 'confirm-order') {
    const items = readBasket();
    if (items.length) {
      track('order_whatsapp', {order_type: 'basket', basket_items: items.length, order_value_mad: basketTotal(items)});
      location.href = whatsappLink(basketMessage());
    }
  } else {
    const id = button.closest('[data-id]')?.dataset.id;
    if (!id) return;
    const current = readBasket().find(item => item.id === id)?.quantity || 1;
    if (action === 'remove') { removeFromBasket(id); track('remove_from_basket', {product: id}); }
    if (action === 'basket-plus') changeBasketQuantity(id, current + 1);
    if (action === 'basket-minus') changeBasketQuantity(id, current - 1);
    renderBasket();
  }
});
document.querySelector('main').addEventListener('change', event => {
  if (!event.target.matches('input[type=number]')) return;
  if (event.target.id === 'product-quantity') {
    productQuantity = clampQuantity(event.target.value);
    event.target.value = productQuantity;
  } else {
    const id = event.target.closest('[data-id]')?.dataset.id;
    if (id) { changeBasketQuantity(id, event.target.value); renderBasket(); }
  }
});
document.querySelector('#theme-button').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  updateThemeButton();
  try { localStorage.setItem(THEME_KEY, theme); }
  catch (error) { console.warn('Unable to save theme preference.', error); }
});
document.querySelector('#language-button').addEventListener('click', () => track(language === 'fr' ? 'switch_to_arabic' : 'switch_to_french'));
document.querySelectorAll('#whatsapp-catalog, #mobile-whatsapp-catalog').forEach(link => link.addEventListener('click', () => track('open_whatsapp_catalog')));
window.addEventListener('popstate', route);
const siteHeader = document.querySelector('.site-header');
function updateStickyHeaderShadow() {
  siteHeader.classList.toggle('is-sticky', siteHeader.getBoundingClientRect().top <= 0);
}
window.addEventListener('scroll', updateStickyHeaderShadow, {passive: true});
updateStickyHeaderShadow();
route();
