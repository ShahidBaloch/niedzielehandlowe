# SERP research – /jakie-sklepy-sa-otwarte-dzisiaj

Date: 2026-12-21. Market: Poland (google.pl). Volume: no data (Ahrefs not checked; add when available).

## Keyword and intent

- Main: "jakie sklepy są otwarte dzisiaj". Close forms: "sklepy otwarte dzisiaj", "czy dziś sklepy są otwarte", "co jest dziś otwarte".
- Intent: an answer for today, for any day type (workday, trading Sunday, non-trading Sunday, holiday, Wielka Sobota), plus which kinds of shops (big chains, Żabka, fuel stations, pharmacies).

## What ranks

- News articles per date ("Sklepy otwarte 26.12.2025 – Żabka, Carrefour, Dino, Lidl", eska.pl; forsal.pl "czy dzisiaj jest niedziela handlowa"). Each goes stale after one day.
- Format: the answer first, then chains one by one with hours.

## What we add

- A live answer for today (re-rendered in the browser from the Polish date, and rebuilt nightly), the same text at build time and in the browser (`src/lib/today.ts`).
- A table of shop kinds with today's status, the next closed days, and the next trading Sundays.
- No chain hours we cannot check: the page points to the chain's store finder (site rule: hours only from official sources).

## Cannibalization

- `/` owns "czy dzisiaj jest niedziela handlowa" (Sunday yes/no). This page owns "which shops, today" for every day type.
- `/sklepy-otwarte-w-niedziele` owns "sklepy otwarte w niedzielę" (chain-by-chain table for Sundays). This page links to it for the full table.
- The homepage card that pointed to the hub as "Jakie sklepy są otwarte?" was renamed to "Sklepy otwarte w niedzielę", so the anchor text matches its target.

## Sources

- https://www.eska.pl/news/biznes/sklepy-otwarte-26-12-2025-zabka-carrefour-dino-lidl-godziny-otwarcia-i-zamkniecia-aa-6oVR-6Ldd-nVT9.html
- https://forsal.pl/gospodarka/aktualnosci/artykuly/10603537,niedziela-handlowa-14122025-wszystkie-sklepy-otwarte-14-grudnia-czy-dzisiaj-jest-niedziela-handlowa.html
