import { DiscordIcon, PlusIcon } from "@/components/icons";
import { links } from "@/content/site";

export function InviteButton({ size, className = "" }: { size?: "sm" | "lg"; className?: string }) {
  const small = size === "sm";
  return (
    <a href={links.invite} className={`glass-btn invite ${size ? `glass-btn--${size}` : ""} ${className}`}>
      {small ? <PlusIcon /> : <DiscordIcon />}
      {small ? "Invite" : "Add to Discord"}
      {small ? <span className="sr-only"> DJ Braum to Discord</span> : null}
    </a>
  );
}
