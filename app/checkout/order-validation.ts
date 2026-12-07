import type { CartOption } from "../components/CartProvider";
import { allProducts, menuCategories, type MenuProduct } from "../menu/menu-data";
import { getProductOptionGroups } from "../menu/customization-options";

export type VerifiedOrderLine = {
  product: MenuProduct;
  options: CartOption[];
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type CartVerification = { ok: true; lines: VerifiedOrderLine[]; subtotal: number } | { ok: false; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Rebuilds display totals from the local menu catalog and known option prices. */
export function verifyCartForCheckout(value: unknown): CartVerification {
  if (!Array.isArray(value) || value.length === 0) return { ok: false, message: "Your demo cart is empty. Add a menu item before checkout." };
  const lines: VerifiedOrderLine[] = [];

  for (const raw of value) {
    if (!isRecord(raw) || !isRecord(raw.product) || typeof raw.product.id !== "string") {
      return { ok: false, message: "A cart item could not be verified. Please return to the menu and add it again." };
    }

    const rawProductId = raw.product.id;
    const product = allProducts.find((entry) => entry.id === rawProductId);
    const category = menuCategories.find((entry) => entry.products.some((item) => item.id === product?.id));
    if (!product || !category) return { ok: false, message: "A menu item could not be verified. Please return to the menu and add it again." };
    if (!Number.isInteger(raw.quantity) || (raw.quantity as number) < 1 || (raw.quantity as number) > 99) {
      return { ok: false, message: `The quantity for ${product.name} is invalid. Please update it in your cart.` };
    }
    if (!Array.isArray(raw.options)) return { ok: false, message: `The options for ${product.name} could not be verified. Please add it again.` };

    const groups = getProductOptionGroups(category.id);
    const selections = new Map<string, string[]>();
    for (const rawOption of raw.options) {
      if (!isRecord(rawOption) || typeof rawOption.name !== "string" || typeof rawOption.value !== "string") {
        return { ok: false, message: `The options for ${product.name} could not be verified. Please add it again.` };
      }
      const group = groups.find((entry) => entry.name === rawOption.name);
      const choice = group?.choices.find((entry) => entry.label === rawOption.value);
      if (!group || !choice) return { ok: false, message: `An option for ${product.name} is no longer available. Please add it again.` };
      const current = selections.get(group.name) ?? [];
      if (current.includes(choice.label) || (!group.kind && current.length > 0)) {
        return { ok: false, message: `The options for ${product.name} are invalid. Please add it again.` };
      }
      selections.set(group.name, [...current, choice.label]);
    }

    for (const group of groups) {
      if (!group.kind && (selections.get(group.name)?.length ?? 0) === 0) {
        // Existing menu quick-adds intentionally use the default option choices.
        selections.set(group.name, [group.choices[0].label]);
      } else if (!group.kind && selections.get(group.name)?.length !== 1) {
        return { ok: false, message: `Please choose ${group.name.toLowerCase()} for ${product.name} again from its product page.` };
      }
    }

    const options: CartOption[] = groups.flatMap((group) => (selections.get(group.name) ?? []).map((label) => {
      const choice = group.choices.find((entry) => entry.label === label)!;
      return { name: group.name, value: choice.label, price: choice.add };
    }));
    const unitPrice = product.price + options.reduce((sum, option) => sum + option.price, 0);
    const quantity = raw.quantity as number;
    lines.push({ product, options, quantity, unitPrice, lineTotal: unitPrice * quantity });
  }

  return { ok: true, lines, subtotal: lines.reduce((sum, line) => sum + line.lineTotal, 0) };
}

export type DemoOrder = {
  reference: string;
  createdAt: string;
  fulfillment: "delivery" | "pickup";
  payment: "cash-on-delivery" | "pay-at-pickup";
  customer: { fullName: string; phone: string; email: string; address: string; area: string; instructions: string };
  lines: VerifiedOrderLine[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
};

export const DEMO_DELIVERY_FEE = 0;
export const DEMO_DISCOUNT = 0;

export const DEMO_ORDER_STORAGE_KEY = "rich-calories-demo-order-v1";
