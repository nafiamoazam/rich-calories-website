export type MenuProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  image: string;
  products: MenuProduct[];
};

const foodPhoto = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1000&q=84`;

const demoProduct = (
  id: string,
  name: string,
  description: string,
  price: number,
  photoId: string,
): MenuProduct => ({
  id,
  name,
  description,
  price,
  image: foodPhoto(photoId),
  imageAlt: `Illustrative food photography for the demo item ${name}`,
});

export const menuCategories: MenuCategory[] = [
  {
    id: "pizza",
    name: "Pizza",
    image: foodPhoto("photo-1692737580547-b45bb4a02356"),
    products: [
      demoProduct("ember-pepperoni", "Ember & Pepperoni", "A classic, reimagined with smoky pepperoni, bubbling cheese, and a crisp golden edge.", 1450, "photo-1692737580547-b45bb4a02356"),
      demoProduct("midnight-margherita", "Midnight Margherita", "Bright tomato, creamy mozzarella, and fresh basil over a beautifully baked base.", 1650, "photo-1578301807752-33631801f8aa"),
      demoProduct("smoky-bbq-chicken", "Smoky BBQ Chicken", "Charred chicken, sweet-smoky sauce, red onion, and a little extra melt.", 1850, "photo-1602658014714-26b99d5a45cf"),
      demoProduct("four-cheese-gold", "Four-Cheese Gold", "A rich blend of cheeses with roasted garlic and a delicate herb finish.", 1950, "photo-1655673653787-b659d6a0165b"),
    ],
  },
  {
    id: "burgers",
    name: "Burgers",
    image: foodPhoto("photo-1639020715359-f03b05835829"),
    products: [
      demoProduct("double-gold", "The Double Gold", "Two seared patties, melted cheddar, pickles, and house-style sauce in a toasted bun.", 1350, "photo-1639020715359-f03b05835829"),
      demoProduct("classic-stack", "Classic Stack", "A juicy patty layered with crisp lettuce, ripe tomato, and a soft sesame bun.", 1150, "photo-1713330801172-03f8d1c0dde7"),
      demoProduct("firehouse-chicken", "Firehouse Chicken", "Crispy chicken, peppery slaw, and a warm kick of smoky chilli mayo.", 1490, "photo-1610970878459-a0e464d7592b"),
      demoProduct("pepper-jam-melt", "Pepper Jam Melt", "A rich cheeseburger with sweet pepper relish and golden, toasted edges.", 1590, "photo-1674073117843-5838b44b7ae0"),
    ],
  },
  {
    id: "special-deals",
    name: "Special Deals",
    image: foodPhoto("photo-1504674900247-0877df9cc836"),
    products: [
      demoProduct("movie-night-duo", "Movie Night Duo", "A made-for-sharing mix of pizza, fries, and two favourite dips.", 2490, "photo-1504674900247-0877df9cc836"),
      demoProduct("gather-round", "The Gather Round", "A generous table spread inspired by burgers, sides, and something to share.", 3590, "photo-1513104890138-7c749659a591"),
      demoProduct("game-night-feast", "Game Night Feast", "A crowd-pleasing spread of savoury bites, crisp sides, and dipping sauces.", 4290, "photo-1476224203421-9ac39bcb3327"),
      demoProduct("golden-table-combo", "Golden Table Combo", "A comfort-food line-up with warm, toasted, and satisfyingly crunchy bites.", 5990, "photo-1547592180-85f173990554"),
    ],
  },
  {
    id: "shawarma",
    name: "Shawarma",
    image: foodPhoto("photo-1529006557810-274b9b2fc783"),
    products: [
      demoProduct("saj-flame-chicken", "Saj Flame Chicken", "Spiced chicken, cool crunch, and a creamy garlic-style sauce in soft saj bread.", 950, "photo-1529006557810-274b9b2fc783"),
      demoProduct("beirut-beef-fold", "Beirut Beef Fold", "Seasoned beef, fresh greens, and tangy sauce wrapped up for a bold bite.", 1150, "photo-1552332386-f8dd00dc2f85"),
      demoProduct("garlic-toum-chicken", "Garlic Toum Chicken", "Golden chicken, crisp salad, and a generous swirl of garlicky sauce.", 1050, "photo-1599487488170-d11ec9c172f0"),
      demoProduct("zaatar-garden", "Zaatar Garden Shawarma", "A fresh, herb-forward wrap with lively seasoning and a creamy finish.", 990, "photo-1529042410759-befb1204b468"),
    ],
  },
  {
    id: "paratha-rolls",
    name: "Paratha Rolls",
    image: foodPhoto("photo-1601050690597-df0568f70950"),
    products: [
      demoProduct("lahore-masala-roll", "Lahore Masala Roll", "A flaky paratha wrapped around spiced chicken, crisp onion, and green chutney.", 880, "photo-1601050690597-df0568f70950"),
      demoProduct("tandoori-crunch-roll", "Tandoori Crunch Roll", "Smoky-style chicken with crunchy salad and a cooling creamy drizzle.", 980, "photo-1626074353765-517a681e40be"),
      demoProduct("green-chutney-roll", "Green Chutney Chicken", "A tender, savoury roll brightened with fresh herbs and a lively chutney.", 1090, "photo-1574660136961-322d7736d3f9"),
      demoProduct("pepper-seekh-roll", "Pepper Seekh Roll", "A peppery, grill-inspired roll with sliced onion and a warm toasted wrap.", 1120, "photo-1604908176997-125f25cc6f3d"),
    ],
  },
  {
    id: "wraps",
    name: "Wraps",
    image: foodPhoto("photo-1626700051175-6818013e1d4f"),
    products: [
      demoProduct("charred-chicken-wrap", "Charred Chicken Wrap", "Grilled chicken, crisp lettuce, tomato, and a creamy herb dressing.", 990, "photo-1626700051175-6818013e1d4f"),
      demoProduct("crispy-heat-wrap", "Crispy Heat Wrap", "Crunchy chicken, fresh greens, and a smoky chilli sauce in a toasted wrap.", 1190, "photo-1559054663-e8d23213f55c"),
      demoProduct("falafel-garden-wrap", "Falafel Garden Wrap", "Golden falafel, bright vegetables, and cool tahini-style dressing.", 1050, "photo-1565299624946-b28f40a0ae38"),
      demoProduct("smoky-bbq-wrap", "Smoky BBQ Wrap", "Tender barbecue-style filling with crunchy slaw and a soft grilled tortilla.", 1250, "photo-1600891964599-f61ba0e24092"),
    ],
  },
  {
    id: "sandwiches",
    name: "Sandwiches",
    image: foodPhoto("photo-1553909489-cd47e0ef937f"),
    products: [
      demoProduct("clubhouse-stack", "The Clubhouse Stack", "Toasted layers with savoury filling, crisp greens, tomato, and a little crunch.", 1100, "photo-1553909489-cd47e0ef937f"),
      demoProduct("philly-pepper-melt", "Philly Pepper Melt", "Warm, savoury strips with sweet peppers and a blanket of melted cheese.", 1290, "photo-1676300184084-de35d56a9a70"),
      demoProduct("crispy-chicken-sandwich", "Crispy Chicken Stack", "Golden chicken, crunchy lettuce, and tangy sauce on toasted bread.", 1390, "photo-1539252554453-80ab65ce3586"),
      demoProduct("roasted-garden-melt", "Roasted Garden Melt", "A colourful vegetable stack with creamy cheese and a crisp toasted finish.", 1190, "photo-1521390188846-e2a3a97453a0"),
    ],
  },
  {
    id: "side-orders",
    name: "Side Orders",
    image: foodPhoto("photo-1573080496219-bb080dd4f877"),
    products: [
      demoProduct("shoestring-fries", "Golden Shoestring Fries", "Crisp, golden fries with a light savoury seasoning.", 490, "photo-1573080496219-bb080dd4f877"),
      demoProduct("onion-rings", "Crispy Onion Rings", "Sweet onion in a delicate, crunchy golden coating.", 650, "photo-1630384060421-cb20d0e0649d"),
      demoProduct("cheddar-dippers", "Cheddar Dippers", "Warm, crisp bites with a rich cheese centre and a golden crumb.", 790, "photo-1576107232684-1279f390859f"),
      demoProduct("fire-kissed-wings", "Fire-Kissed Wings", "Savoury wings with a sticky, smoky glaze and a little heat.", 950, "photo-1562967916-eb82221dfb92"),
    ],
  },
];

export const allProducts = menuCategories.flatMap((category) => category.products);

export function getProductsByCategory(categoryId: string): MenuProduct[] {
  return menuCategories.find((category) => category.id === categoryId)?.products ?? [];
}

export const popularProducts = [
  allProducts.find((product) => product.id === "ember-pepperoni")!,
  allProducts.find((product) => product.id === "double-gold")!,
  allProducts.find((product) => product.id === "saj-flame-chicken")!,
  allProducts.find((product) => product.id === "clubhouse-stack")!,
];

export const customerFavorites = [
  allProducts.find((product) => product.id === "four-cheese-gold")!,
  allProducts.find((product) => product.id === "firehouse-chicken")!,
  allProducts.find((product) => product.id === "tandoori-crunch-roll")!,
  allProducts.find((product) => product.id === "golden-table-combo")!,
];

export const specialDeals = menuCategories.find((category) => category.id === "special-deals")!.products;
