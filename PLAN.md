# MIS 325 development plan

Build one local page that lets users start with either paint range and compare colors side by side. Games Workshop’s app already shows comparable Tone Pro paints for traditional Warhammer Colour paints. The first demo should prove that users can also start with Tone Pro and look up traditional paints. [Games Workshop’s comparison tool](https://www.warhammer-community.com/en-gb/articles/2kvipmuo/paint-warhammer-app-your-new-painting-companion/)

## 1. Build the paint comparison first

1. **Set up Next.js locally.** Use PowerShell on Windows and initialize Next.js directly in the existing project folder. Add a shared footer that reads exactly `Made for MIS325.` on every page.
2. **Create a small mock paint list.** Use clearly labeled fictional paints, swatches, and sample matches. Include starting paints with zero, one, and several matches.
3. **Add both search directions.** Let users choose **Traditional → Tone Pro** or **Tone Pro → Traditional**, then find and select a starting paint by name.
4. **Show the comparison.** Display the selected paint’s name and swatch beside each candidate. Walk through both directions and check that the page explains when there are no matches. This is the first working demo.

## 2. Verify the data and scope recipe search

5. **Check Paintdex before replacing the mocks.** Confirm the paint records, how each range is identified, and the reuse terms and attribution for the files you plan to use. Check whether documented matches are available for reuse. If you calculate matches from Paintdex’s approximate swatches, label the results **Approximate color similarities**. [Paintdex data documentation](https://github.com/s10-steve/paintdex/blob/main/data/paints/README.md)
6. **Plan a separate recipe search.** Use ’Eavy Archive as the sole recipe source. Confirm the accuracy and reuse permissions of the recipe data before publishing. If reusable recipe data is unavailable, defer implementation.

   - **Database design.** Give each recipe a faction, its original archive title, a searchable faction-specific name, an optional model, finished color tags, and its archive URL. Search across these fields so one query can combine faction, model where listed, and finished color.
   - **Search example.** The archive calls the entry **Black Armour** under **Black Templars**. If the entry is included, keep **Black Armour** as the source title and use **Black Templars Black** as a searchable name. Verify that searching `Black Templars Black` finds that entry. [’Eavy Archive’s Black Templars entry](https://eavy-archive.com/40k/space-marines/?modal=black-templars)

## 3. Connect and publish later

7. **Connect Supabase** after the local comparison works and the paint data is ready.
8. **Publish the final repository on GitHub as public** with setup instructions and data attribution. Keep credentials out of the repository.
9. **Deploy to Vercel** and recheck both search directions, the swatches, and the exact footer on every page.
