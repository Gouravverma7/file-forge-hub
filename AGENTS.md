# Architecture decisions

- Keep tool detail pages under a single `/tools/:toolId` route driven by the shared catalog, so every listed tool receives a stable URL without duplicated page logic.
- Process supported files locally in the browser and never upload them by default; this preserves privacy and avoids requiring a backend.
- Keep interface translations in local dictionaries rather than a runtime translation service, so language selection works without sending site or file text elsewhere.
