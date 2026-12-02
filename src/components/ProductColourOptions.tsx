import type { ProductColourVariant } from "@/lib/products";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function ProductColourOptions({ variants, selectedId, onSelect }: {
  variants: ProductColourVariant[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  if (variants.length === 0) return null;
  return (
    <fieldset className="mt-6">
      <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">Colour</legend>
      <RadioGroup aria-label="Available colours" value={selectedId ?? ""} onValueChange={onSelect} className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start">
        {variants.map((variant) => (
          <label key={variant.id} className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
            <RadioGroupItem value={variant.id} aria-label={variant.label} />
            <span>{variant.label}</span>
          </label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}