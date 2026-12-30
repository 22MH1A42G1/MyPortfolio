# Indana Aditya · Portfolio v2

A responsive Next.js portfolio for my Python, AWS and machine learning projects. It includes an interactive education and internship map, project details, credentials, coding activity and a contact form.

[Portfolio](https://indana-aditya.vercel.app) · [GitHub](https://github.com/22MH1A42G1)

## Run locally

Install Node.js 24.x and use npm in this directory.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server with Ctrl+C. Use `npm run build` and then `npm start` for a production check.

## Update content

- `app/content.ts` contains project descriptions, demo availability, profile links, journey entries and credentials.
- `app/page.tsx` contains the home page, navigation, project gallery and credential views.
- `app/journey.tsx` contains the interactive map.
- `app/coding.tsx` contains profile statistics and activity snapshots. Refresh these by hand when publishing new figures.
- `app/globals.css` controls layout, colours, animation and responsive styling.
- `public/` contains local images, logos, fonts and the public résumé. Check the résumé for private contact information before replacing it.

## Deploy on Vercel

Use the existing project connected to [22MH1A42G1/MyPortfolio](https://github.com/22MH1A42G1/MyPortfolio). The repository root contains both `package.json` and `vercel.json`. Keep Root Directory at the repository root and leave Output Directory on its default. The configuration selects Next.js, Node.js 24.x, `npm ci` and `npm run build`. The contact route needs a server runtime.

Preview a feature branch before merging into the production branch. Check both mobile and desktop navigation, the map markers, project cards, credential links, résumé and contact form. Check the production URL after merging. To restore the previous site quickly, use Instant Rollback in the Vercel project, then revert or fix the merged change in GitHub.

## Contact form

`app/contact.tsx` calls `app/api/contact/route.ts`. The server validates the submitted fields and forwards messages to the address in `app/content.ts` using [FormSubmit](https://formsubmit.co/). First use may require the mailbox owner to activate the form. Look in the inbox and spam folder, activate the intended domain if prompted and confirm receipt of a test message sent from the deployed domain. A successful relay response indicates submission for delivery. Check the actual inbox to confirm arrival.

If delivery cannot be confirmed and no private copy was saved, the form keeps the message and offers a prefilled email link. Deduplication and throttling apply within each warm server instance.

### Optional private copies

Email forwarding is enabled by default. To keep a private copy of each new message, connect a [private Vercel Blob store](https://vercel.com/docs/vercel-blob/private-storage) to the production project and set the server environment variable `SAVE_CONTACTS` to `true` in Vercel. Use the store connection's credentials. Redeploy, then confirm a test copy appears under `portfolio-messages/` in the private store. Only enable storage if you intend to retain visitor data. Delete old files when no longer needed. Keep credentials out of Git and client-side variables.
