/* ══════════════════════════════════════════════════════
   YES AFRICA FAST FOOD — Data Store (shared)
══════════════════════════════════════════════════════ */

const MENU = [
  { id:1,  name:"Ndolé au Bœuf",        cat:"africain",  price:3500, badge:"Populaire",  isNew:false, rating:4.9, time:30, desc:"Le plat national camerounais. Feuilles de ndolé, bœuf fondant, crevettes séchées.",  img:"https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500&h=300&fit=crop&q=80" },
  { id:2,  name:"Poulet DG",             cat:"africain",  price:4500, badge:"Best-seller", isNew:false, rating:5.0, time:40, desc:"Poulet sauté avec légumes croquants et banane plantain dorée.",                       img:"https://images.unsplash.com/photo-1532636875304-0c89119d9b4d?w=500&h=300&fit=crop&q=80" },
  { id:3,  name:"Grillades de Porc",     cat:"grillades", price:3000, badge:"Nouveau",     isNew:true,  rating:4.7, time:25, desc:"Côtes marinées aux épices africaines, grillées au feu de bois.",                      img:"https://images.unsplash.com/photo-1529565214658-f0f58bf9c0e9?w=500&h=300&fit=crop&q=80" },
  { id:4,  name:"Eru au Waterleaf",      cat:"africain",  price:3000, badge:"Maison",      isNew:false, rating:4.8, time:35, desc:"Légumes eru et waterleaf mijotés avec viande fumée et palme rouge.",                  img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop&q=80" },
  { id:5,  name:"Brochettes de Bœuf",   cat:"grillades", price:2500, badge:"Populaire",   isNew:false, rating:4.6, time:20, desc:"Cubes de bœuf marinés aux épices locales, grillés sur braises.",                     img:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=300&fit=crop&q=80" },
  { id:6,  name:"Burger Africain",       cat:"fastfood",  price:2800, badge:"Fusion",      isNew:false, rating:4.5, time:15, desc:"Steak de bœuf local, sauce épicée maison, salade et pain artisanal.",               img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=300&fit=crop&q=80" },
  { id:7,  name:"Jollof Rice Festif",    cat:"africain",  price:2800, badge:"West Africa", isNew:false, rating:4.7, time:30, desc:"Riz cuisiné à la tomate et épices, accompagné de poulet frit croustillant.",         img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=300&fit=crop&q=80" },
  { id:8,  name:"Jus de Gingembre",      cat:"boissons",  price:800,  badge:"Naturel",     isNew:false, rating:4.9, time:5,  desc:"Jus de gingembre frais pressé, légèrement citronné. Rafraîchissant et tonique.",     img:"https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=500&h=300&fit=crop&q=80" },
  { id:9,  name:"Alloco & Poisson",      cat:"africain",  price:2200, badge:"Classique",   isNew:false, rating:4.6, time:20, desc:"Banane plantain mûre frite accompagnée de poisson frit et sauce tomate-piment.",     img:"https://images.unsplash.com/photo-1540189549336-e6e99eb57c3?w=500&h=300&fit=crop&q=80" },
  { id:10, name:"Poulet Grillé Entier",  cat:"grillades", price:8000, badge:"Famille",     isNew:false, rating:4.8, time:50, desc:"Poulet fermier entier mariné 24h aux épices africaines. Pour 3-4 personnes.",        img:"https://images.unsplash.com/photo-1598103442097-8b74394b95c8?w=500&h=300&fit=crop&q=80" },
  { id:11, name:"Milkshake Mangue",      cat:"boissons",  price:1200, badge:"Tropical",    isNew:true,  rating:4.7, time:5,  desc:"Milkshake crémeux à la mangue africaine fraîche.",                                  img:"https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&h=300&fit=crop&q=80" },
  { id:12, name:"Gâteau Chocolat",       cat:"desserts",  price:1500, badge:"Maison",      isNew:false, rating:4.8, time:5,  desc:"Fondant au chocolat cuit maison avec crème fraîche.",                               img:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=300&fit=crop&q=80" }
];

const TESTIMONIALS = [
  { name:"Marie-Claire N.", city:"Douala",       order:"Ndolé + Poulet DG",   text:"Incroyable ! Le ndolé était exactement comme celui de ma mère. Livraison en 38 minutes, encore chaud. Je recommande à tous !", stars:5, img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80" },
  { name:"Patrick K.",      city:"Bassa",        order:"Grillades de Porc",   text:"Les grillades sont une tuerie ! La sauce pimentée maison est divine. Commande facile, paiement MTN sans souci. Fidèle client !", stars:5 },
  { name:"Christelle M.",   city:"Akwa",         order:"Buffet mariage",      text:"YES AFRICA a géré le buffet de l'anniversaire de mon fils. 80 personnes régalées ! Professionnel, ponctuel, succulent.",        stars:5, img:"https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=80&h=80&fit=crop&q=80" },
  { name:"Emmanuel T.",     city:"Makepe",       order:"Jollof Rice Festif",  text:"Le meilleur Jollof Rice de Douala. On sent que c'est cuisiné avec passion. Livraison rapide et livreur très sympa.",             stars:5 },
  { name:"Larissa B.",      city:"Bonamoussadi", order:"Alloco + Jus Gingembre", text:"L'alloco était parfait — bien doré et pas trop sucré. Le jus de gingembre frais est une révélation. Merci YES AFRICA !", stars:5, img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&h=80&fit=crop&q=80" },
  { name:"Samuel A.",       city:"Logpom",       order:"Brochettes de Bœuf",  text:"Super service ! Les brochettes étaient bien épicées et la livraison ultra-rapide. 5 étoiles méritées.",                         stars:5 }
];

const ACCOUNTS = {
  'client@yes.cm':  { pwd:'1234', role:'client',  name:'Marie-Claire N.',  img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80' },
  'livreur@yes.cm': { pwd:'1234', role:'livreur', name:'Pierre Kamdem',    img:'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=80&h=80&fit=crop&q=80' },
  'admin@yes.cm':   { pwd:'1234', role:'admin',   name:'Franck Touko',     img:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&q=80' }
};

const CAT_LABELS = {
  africain: 'Plat Africain', grillades: 'Grillades',
  fastfood: 'Fast Food',     boissons: 'Boisson', desserts: 'Dessert'
};
