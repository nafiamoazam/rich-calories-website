export type Choice = { label: string; add: number };
export type OptionGroup = { name: string; choices: Choice[]; kind?: "check" };

export function getProductOptionGroups(categoryId: string): OptionGroup[] {
  if (categoryId === "pizza") return [
    { name: "Size", choices: [{ label: "Personal", add: 0 }, { label: "Regular", add: 350 }, { label: "Large", add: 750 }] },
    { name: "Crust", choices: [{ label: "Classic", add: 0 }, { label: "Cheese crust", add: 320 }, { label: "Thin & crisp", add: 0 }] },
    { name: "Extra toppings", kind: "check", choices: [{ label: "Extra mozzarella", add: 180 }, { label: "Jalapeños", add: 90 }, { label: "Olives", add: 100 }] },
  ];
  if (categoryId === "burgers") return [
    { name: "Burger style", choices: [{ label: "As described", add: 0 }, { label: "Double patty", add: 390 }, { label: "Extra cheese", add: 150 }] },
    { name: "Add-ons", kind: "check", choices: [{ label: "Crispy onions", add: 100 }, { label: "Smoky sauce", add: 80 }, { label: "Extra pickles", add: 60 }] },
  ];
  if (categoryId === "special-deals") return [
    { name: "Serving", choices: [{ label: "As listed", add: 0 }, { label: "Add a side of fries", add: 320 }, { label: "Add two dips", add: 150 }] },
  ];
  if (categoryId === "side-orders") return [
    { name: "Portion", choices: [{ label: "Regular", add: 0 }, { label: "Share size", add: 280 }] },
    { name: "Dip", choices: [{ label: "No dip", add: 0 }, { label: "Garlic dip", add: 100 }, { label: "Smoky chilli dip", add: 100 }] },
  ];
  return [
    { name: "Preparation", choices: [{ label: "As described", add: 0 }, { label: "Extra toasted", add: 0 }] },
    { name: "Add-ons", kind: "check", choices: [{ label: "Extra cheese", add: 150 }, { label: "Avocado", add: 220 }, { label: "Extra sauce", add: 80 }] },
    { name: "Heat", choices: [{ label: "Mild", add: 0 }, { label: "Medium", add: 0 }, { label: "Hot", add: 0 }] },
  ];
}
