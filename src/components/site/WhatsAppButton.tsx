import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

type Props = Omit<ComponentProps<typeof Button>, "asChild"> & {
  label?: string;
  showIcon?: boolean;
};

export function WhatsAppButton({
  label = "Try WhatsApp Support",
  showIcon = true,
  className,
  size = "lg",
  ...rest
}: Props) {
  return (
    <Button
      asChild
      size={size}
      className={cn(
        "group rounded-full bg-gradient-to-br from-[oklch(0.72_0.18_150)] via-[oklch(0.62_0.16_150)] to-[oklch(0.55_0.14_155)] font-semibold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:shadow-lg hover:brightness-105",
        className,
      )}
      {...rest}
    >
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        {showIcon && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="size-5 transition-transform group-hover:scale-110"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19.11 4.91A10 10 0 0 0 4.07 18.2L3 22l3.9-1.02a10 10 0 0 0 4.84 1.24h.01a10 10 0 0 0 7.07-17.31ZM11.76 20.5h-.01a8.3 8.3 0 0 1-4.24-1.16l-.3-.18-2.32.6.62-2.26-.2-.32a8.3 8.3 0 1 1 6.45 3.32Zm4.78-6.22c-.26-.13-1.55-.76-1.79-.85-.24-.09-.41-.13-.59.13-.18.26-.68.85-.83 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.4-2.1-1.3-.78-.7-1.3-1.55-1.46-1.81-.15-.26-.02-.4.11-.53.11-.11.26-.3.39-.45.13-.15.17-.26.26-.43.09-.18.04-.33-.02-.46-.07-.13-.59-1.42-.81-1.95-.21-.51-.43-.44-.59-.45h-.5c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.2 0 1.3.95 2.55 1.08 2.73.13.18 1.86 2.84 4.5 3.98.63.27 1.12.43 1.5.55.63.2 1.2.17 1.66.1.51-.07 1.55-.63 1.77-1.24.22-.61.22-1.13.16-1.24-.06-.11-.24-.18-.5-.31Z" />
          </svg>
        )}
        {label}
      </a>
    </Button>
  );
}
