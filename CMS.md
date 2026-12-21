# Thane & Reeve editorial guide

## Try the local editor

Open [Editorial desk](http://127.0.0.1:4186) on the Mac running this project. If the server has stopped, run `npm ci` after a fresh checkout and `npm run cms` from the site folder. Leave that process running. The editor and [site preview](http://127.0.0.1:4187) listen only on this Mac.

1. Choose a section. Expand a record by clicking its name.
2. Make your changes. Use **Add item** for new articles, properties or list entries. **Move up** controls the order. The first contact mailbox also supplies the firm's structured data.
3. Choose **Save locally**, then **Preview**. The preview shows saved files. Discard edits cancels changes since the last save. A save changes the working copy and does not publish.
4. For a new insight, use a unique lowercase URL ending with hyphens, a date like 2026-12-21, author, category, reading time, excerpt, image and body. Use Markdown in the local editor. Add a blank line between paragraphs. Keep existing URL endings stable so earlier links continue to work.
5. Check the list and detail views, including the mobile view. Homepage featured properties are curated separately. Use the same property URL ending there. For 907 Main, also check the founder letter, track record, case study and detail metrics.

The local editor accepts existing /uploads/ paths. The hosted CMS configuration provides a media picker. Use public, approved images and unique, simple filenames. Do not upload confidential material, unpublished deal documents or personal information. This repository is public, including non-production branches.

## Connect the client workspace

This project uses the [Pages CMS configuration](https://pagescms.org/docs/configuration/content/) in .pages.yml. The 16 sections map directly to JSON files in src/content. The client does not need to edit code. After access is granted, open [the hosted editor](https://thaneandreeve.com/admin) and sign in with the invited email address. Hosted saves commit to the selected branch. Saving on main can publish the change automatically.

1. Verify that the project is durjoyace/cambridgeproperty. Confirm which branch Vercel uses for production and whether previews run for edits.
2. A repository manager can connect [Pages CMS](https://app.pagescms.org/) to this repository only. Start on a branch used for review. Verify access controls before inviting anyone. Use branch protection and restrict editor access to the intended branch where supported. See [collaborator permissions](https://pagescms.org/docs/guides/collaborators/).
3. Test a harmless edit and image upload with a test collaborator. Verify that an accepted save creates the expected commit, the build succeeds and the preview matches. Restore the test change and confirm the restored preview. Then invite the named editors after approval.
4. For each release, review the diff, preview and checks. Merge approved edits to the production branch only when ready to publish. Confirm the public page, its canonical URL and /sitemap.xml after deployment. For rollback revert the relevant commit, rebuild and check the affected URLs. Avoid concurrent edits to the same section.

## Maintenance

Run `npm run typecheck`, `npm run lint`, `npm test`, `npm audit --omit=dev --audit-level=high` and `npm run build` before release. The build validates the content, generates article and property pages and verifies the sitemap against rendered files. Use `npm run build` as the host build command. Run `node scripts/audit.mjs` for a fresh public HTML inventory.

Layout, navigation, legal copy, form delivery and integrations, several introductory paragraphs, and some repeated claims remain developer-managed. The production build generates /llms.txt from the published content. Keep principal anchors stable, match article author names to their About profiles and supply an update date when revising an article. Use the project source fields for public HTTPS citations. Leave the unit count empty when a design is still changing. A contact display change does not redirect form submissions. API keys and client submissions do not belong in the CMS.

### Local guides and principal pages

The profile identifier on each About entry sets the public URL at `/about/identifier`. Keep it stable. Select experience by entering existing project slugs. A profile shows the first source for each linked project, so place the most relevant public record first.

The article author must match the principal’s full name for automatic byline and profile links. Use **Thane & Reeve** for firm-authored guides. Updates to Capital, Management, home, seller and case study questions also update the generated answer guide. Run `npm run build` before release to verify links, image dimensions, metadata and FAQ consistency.
