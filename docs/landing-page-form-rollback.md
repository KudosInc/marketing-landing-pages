# Roll back landing page changes

## Short HubSpot form

The short HubSpot form is used for the main form on every form-bearing landing page, including the `/demo-video` dialog. One setting controls the embeds and the compact card layouts.

1. In [src/config/landing-pages.ts](../src/config/landing-pages.ts), set `shortLandingPageFormEnabled` to `false`.
2. Run `npm run build` and preview `/employee-rewards`, `/OA/healthcare-recognition`, and `/demo-video`. Verify the original embeds using the IDs below, the hero cards’ original height and desktop alignment, and the demo form in the click-to-open dialog.
3. Merge the setting change into `main`. The [Deploy to GitHub Pages workflow](../.github/workflows/deploy.yml) runs on pushes to `main`. After it succeeds, verify that the original forms render on the live pages.

| Pages | Original main form ID |
| --- | --- |
| Employee Recognition, Employee Rewards, Capterra, Leading Employee Rewards Platform, Leading Peer Recognition Software | `752783ec-f67e-493a-8251-642812d70938` |
| `/OA/` variants and Healthcare Recognition, Rewards, and Awards | `431c296a-48d1-4dbe-b8d2-968b1c3c6f9a` |
| Demo Video | `b72aaabd-9629-4fc4-9e90-dc35f7cf6d40` |

To restart the experiment, set the flag to `true` and redeploy. This restores the short form (`9665d85f-7d09-4a63-a21f-5553f2b5b5cf`) and the compact card layouts. Before launching, verify the HubSpot submission flow, including lead routing, conversion tracking, and access to the demo video after submission.

## Support and Existing Client Login links

1. In [src/config/landing-pages.ts](../src/config/landing-pages.ts), set `landingPageHeaderActionsEnabled` to `true` to restore both links independently of the form experiment.
2. Run `npm run build` and preview `/employee-recognition` and `/employee-rewards` at desktop width. Both links should appear in the header on those pages. Page-specific header settings still apply, so routes such as `/OA/employee-recognition` keep their logo-only header.
3. Merge into `main` and verify the links after the GitHub Pages deployment. Set the flag back to `false` and redeploy to hide the links again.
