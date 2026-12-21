import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enquiryUrl } from "@/lib/whatsapp";

// Opens WhatsApp with an enquiry pre-filled for this product.
export function EnquiryButton({ productName }: { productName: string }) {
  return (
    <Button asChild variant="outline" className="mt-4 min-h-11 h-auto w-full whitespace-normal border-rose/30 bg-footer-surface px-3 py-3 text-xs text-wine">
      <a href={enquiryUrl(productName)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${productName} on WhatsApp`}>
        <MessageCircle aria-hidden="true" /> Enquire on WhatsApp
      </a>
    </Button>
  );
}
