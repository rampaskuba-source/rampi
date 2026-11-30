Nainstaluj nástroje pro e-shop tým. Rampi do Terminálu nepíše – co jde, spusť sám, a slash příkazy mu vypiš k vložení.

1. Spusť: `claude mcp add playwright -- npx @playwright/mcp@latest` (prohlížeč pro testera).
2. Vypiš Rampimu tyto řádky k vložení do Claude Code, jeden po druhém:
```
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
```
3. Ověř, že je Node 22+ (taste-skill ho potřebuje). Když chybí, řekni Rampimu jednou větou, co nainstalovat.
4. Figma MCP jen když Rampi řekne, že používá Figmu.
Na konci: 2 řádky, co je nainstalované a co je potřeba restartovat.
