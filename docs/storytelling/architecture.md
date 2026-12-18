# Visual storytelling architecture

## Principles

- Horizontal chapter navigation on desktop.
- Vertical chapter navigation on narrow portrait screens.
- Vertical storytelling within every chapter.
- Persistent chapter navigation.
- Independent scene compositions.
- Minimal visible narrative text.
- Original illustrations and authentic archival material.
- No unnecessary animation dependencies.

## Component ownership

StoryMode owns chapter navigation and the persistent shell.

StoryCanvas owns the common vertical storytelling surface.

StoryTile provides reusable visual surfaces.

Reveal provides progressive scroll-triggered animation.

Each chapter owns its scenes, composition and unique illustrations.

## Privacy and authenticity

Only approved public material belongs in the website repository.

Original private archives remain outside the repository.

Recreated artifacts and historical illustrations must not be
presented as authentic archival photographs.

Approximate historical figures should be identified as approximate.

## Accessibility

Respect reduced-motion preferences.

Maintain keyboard navigation and visible focus indicators.

Do not make animation essential to understanding content.

Preserve normal vertical scrolling and browser zoom.
