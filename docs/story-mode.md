# Story Mode

## Vision

An immersive, interactive and continuously evolving autobiography.

Story Mode is an independent experience within tomschorel.com.
It is not a conventional CV, portfolio or strictly chronological timeline.

The narrative begins in 2006, but subsequent chapters are organised
around experiences, businesses and ideas rather than calendar years.

## Initial chapters

1. The Beginning
2. Eurocars
3. Seoul's Startup Scene
4. SHAPEit
5. A New Continent
6. Dsmile
7. Antler
8. Uber

The number, order and internal structure of chapters may evolve.

## Experience principles

- Full-screen, immersive presentation.
- Persistent access to the home page.
- Horizontal main timeline on desktop.
- Vertical main timeline on narrow portrait screens.
- Smooth, interruptible chapter transitions.
- Independent subchapter navigation.
- Keyboard, touch and pointer accessibility.
- Respect reduced-motion preferences.
- Individual visual identities for chapters.
- No mandatory number of subchapters.
- Optional interactive experiences within chapters.
- Preserve narrative position when closing an experience.

## Interactive experiences

Chapters may contain independent interactive components, including:

- Business and economic simulations.
- Animated illustrations.
- Interactive maps.
- Educational demonstrations.
- Historical photographs and documents.
- Product demonstrations.
- Videos and other media.

Interactive experiences should load on demand.

Shared modal infrastructure should manage focus, accessibility,
dismissal, animation and responsive presentation.

## Architecture

StoryMode orchestrates the experience.

The central chapter registry defines chapter identifiers, titles,
ordering, publication status and subchapter metadata.

Navigation and controls remain independent of chapter content.

Each chapter owns its narrative, visual presentation, styles
and specialised interactive components.

Create additional folders and abstractions only when needed.

Use stable identifiers rather than numerical chapter indexes.

## Reading progress and bookmarks

Remember the visitor's last position using browser-local storage.

Bookmarks are separate from automatic reading progress.

Support returning to the last visited position and restarting
the experience.

Use a versioned storage format.

Handle unavailable, invalid or cleared browser storage gracefully.

Progress and bookmarks remain local to the visitor's browser.

## Performance

Load the active chapter and its required assets.

Avoid loading all chapter components and interactive experiences
when entering Story Mode.

Use selective prefetching where appropriate.

Optimise large images and load videos on demand.

Avoid unnecessary dependencies.

## Privacy and security

Do not introduce analytics, tracking, accounts, databases or
external services without explicit owner approval.

Do not transmit reading progress or bookmarks to a server.

Treat browser storage as untrusted input.

Everything inside public/ is publicly accessible.

Do not include private documents, personal data, confidential
commercial information or unapproved intellectual property.

Draft status is a presentation control, not a security boundary.

Historical figures and illustrative assumptions must be
clearly distinguished.

## Development approach

Build organically in small, reversible stages.

Keep the landing page independent of chapter implementation.

Maintain TypeScript, linting and production build validation.

Do not deploy without explicit owner approval.

## Future considerations

Shareable chapter and subchapter URLs.

Context-aware resume invitation on the landing page.

Chapter-specific transition effects.

These features remain subject to implementation decisions.
