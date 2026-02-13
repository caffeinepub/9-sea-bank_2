# Specification

## Summary
**Goal:** Remove Internet Identity/login gating so the app opens directly into the main UI without any sign-in flow or identity-based UI.

**Planned changes:**
- Update the root app routing/render logic to no longer conditionally show a LoginScreen based on identity state, and always render the main home content.
- Remove all user-facing login/logout and identity-dependent UI elements (e.g., account dropdown, principal display, sign-in/sign-out actions, and any “connecting” messaging) from the header and pages.

**User-visible outcome:** On a fresh browser session, the app loads straight into the main home experience with no login screen and no sign-in/sign-out or Internet Identity-related UI anywhere.
