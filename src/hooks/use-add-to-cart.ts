import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { addToCart, needsColourChoice } from "@/lib/cart";
import { updateCart } from "@/lib/cart-store";
import { products } from "@/lib/products";

// Shared by every Add to Cart button. Products with colours are sent to their page to pick one first.
export function useAddToCart() {
  const navigate = useNavigate();
  return (productId: string, variantId?: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (needsColourChoice(product) && !variantId) {
      toast("Please choose a colour", { description: product.name });
      void navigate({ to: "/product/$id", params: { id: product.id } });
      return;
    }
    updateCart((lines) => addToCart(lines, product.id, variantId));
    toast.success("Added to cart", {
      description: product.name,
      action: { label: "View cart", onClick: () => void navigate({ to: "/cart" }) },
    });
  };
}
