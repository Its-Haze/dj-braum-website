import { BrandLink } from "@/components/brand-link";
import { links, nav } from "@/content/site";

const columns = [
  { title: "DJ Braum", items: [...nav, { label: "Add to Discord", href: links.invite }, { label: "Vote on top.gg", href: links.vote }] },
  {
    title: "More from Haze",
    items: [
      { label: "League RPC", href: links.leagueRpc },
      { label: "Aion RPC", href: links.aionRpc },
      { label: "Valorant RPC", href: links.valorantRpc },
      { label: "odyle.app", href: links.odyle },
      { label: "haze.sh", href: links.haze },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Discord server", href: links.discord },
      { label: "GitHub", href: links.github },
      { label: "Ko-fi", href: links.kofi },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="foot-about">
        <BrandLink />
        <p>
          Made by <a href={links.haze}>Haze</a>, free to use. It isn&apos;t affiliated with or endorsed by Riot Games, who own Braum and
          League of Legends.
        </p>
      </div>
      {columns.map((col) => (
        <nav key={col.title} aria-label={col.title}>
          <h2>{col.title}</h2>
          {col.items.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      ))}
    </footer>
  );
}
