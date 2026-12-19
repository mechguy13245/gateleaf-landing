# Lake Kawaguchi

Created with the built-in OpenAI image generation tool. The generated PNG was encoded in WebP for the website with `cwebp -q 90 -m 6`. The illustration is [in the public folder](../public/kawaguchi.webp).

## Generation prompt

Use case: illustration-story. Generate ONLY the original panoramic illustration for the background of an exceptionally beautiful modern travel brand hero. Wide landscape image, 2.4:1 aspect ratio, 2688 by 1120. No text, website elements, lettering, logos or borders of any kind. A serene, richly layered vintage Japanese railway travel poster lithograph, with the clarity and economy of a contemporary French cut-paper editorial print, depicting Lake Kawaguchi in early autumn. Rich deep pine teal, dark forest green, muted jade, powder blue, pale ochre, vermilion against a light warm cream paper sky. Detailed but very intentional graphic shapes with slight hand printed pigment texture and subtle grain. Very asymmetrical composition for copy space. A majestic snow capped indigo-slate Mount Fuji centered at 77% across the frame with its peak 35% from the top, behind it a flat vermilion red sun centered 82% from the left, 31% from the top. Gentle banks of a few thin white ribbon clouds and mist drifting horizontally, layered blue green foothills, blue-green lake and delicate reflection. Pine covered hills and dark pines framing the lower far right edge. A striking traditional red Japanese lakeside torii gate standing in the shallows of the lake on the right near 84% across and 72% down, with its reflection. Tiny boat on the lake. Keep all strong color, scenery and detail on the right-hand half and along the very bottom. Landscape slopes down sharply toward the bottom left, wrapping the edges of the page in a fine detailed very low strip of distant teal headlands and water. CRITICAL: the left 48% of the image all the way from the top down to 84% of the height is just perfectly quiet, empty, pale warm ivory sky for typography to be added later. Keep the full top 16% of the frame empty pale warm cream as well. No artwork on the left above the bottom strip. No blossom branches overhead, no mountains on the left. Sophisticated sunlit, peaceful, timeless print artwork with realistic Japanese geography. No type, no UI, no stamps, no airplanes, no buildings, no gradients to white, no frames.

# Family by train

Created with the built-in OpenAI image generation tool and encoded with `cwebp -q 84 -m 6`. The illustration is [in the public folder](../public/journey.webp).

## Generation prompt

Use case: illustration-story. Make an original 3:2 landscape illustration of an intimate family train journey in Japan, a companion print for a premium travel website in a vintage Japanese railway travel poster style. Art only. This is an exquisitely crafted, slightly grainy, screenprinted editorial illustration. Tight graphic composition looking diagonally down the side of a vintage Japanese deep pine green sleeper train, one large gently rounded window nearly fills the illustration, with lower window sill and slender vertical frame divisions. Inside, we see the dark-haired mother and father and small child with a warm vermilion sweater from behind, child pointing toward the distant mountain, leaning forward with wonder. Cozy luggage on overhead rack, rich verdant green upholstered seats. Beyond the window is a bright tranquil expansive panorama of indigo layers of mountains, a fine white peak of Fuji, small pale amber houses amid sunshine, lake reflecting burnt orange, warm creamy paper sky, wisps of delicate ribbon clouds. Bold graphic shapes, tactile printed ink with fine paper grain, dark forest green inks, jade and faded teal-blue, highlights in pale ochre and warm vermilion. Subtle realistic proportions, no cartoon eyes, no photographs, no 3D, no words or labels anywhere. No inset frames or mat, borderless edge to edge illustration.

# Japan visa itinerary preview

[The preview image](../public/itinerary-preview.webp) and [the sample PDF](../public/sample-japan-visa-itinerary.pdf) are a real Gateleaf export of a fictional trip, not an illustration. On 19 December 2026 a throwaway script outside both repositories called `schedulePDF(days, true)` from gateleaf-app’s `src/lib/export.ts` at revision `803d150`. The `true` argument keeps the draft notice, as for any schedule the traveller hasn’t marked as reviewed. `node scripts/render-itinerary-preview.mjs` then rendered page 1 at 960 × 1358 pixels as a WebP at quality 80.

The trip matches the landing page’s sample: New Delhi to Haneda, arriving 12 January 2027, with insurance from 12 to 20 January. The hotels and phone numbers are invented. Reuse these rows when you export the sample again.

| Date | Activity plan | Contact | Accommodation |
| --- | --- | --- | --- |
| 2027-01-12 | Arrive at Haneda Airport from New Delhi. Check in at the hotel. Evening walk in Shinjuku. | +81 3 0000 0000 | Mori House, Shinjuku, Tokyo |
| 2027-01-13 | Meiji Jingu and Harajuku. Afternoon in Shibuya. | +81 3 0000 0000 | Mori House, Shinjuku, Tokyo |
| 2027-01-14 | Senso-ji in Asakusa, then Ueno Park. | +81 3 0000 0000 | Mori House, Shinjuku, Tokyo |
| 2027-01-15 | Day trip to Kamakura: the Great Buddha and Hase-dera. | +81 3 0000 0000 | Mori House, Shinjuku, Tokyo |
| 2027-01-16 | Shinkansen from Tokyo to Kyoto. Check in at the hotel. Evening in Gion. | +81 75 000 0000 | Kamo Garden Inn, Kyoto |
| 2027-01-17 | Fushimi Inari Taisha, then Kiyomizu-dera. | +81 75 000 0000 | Kamo Garden Inn, Kyoto |
| 2027-01-18 | Arashiyama bamboo grove and Tenryu-ji. | +81 75 000 0000 | Kamo Garden Inn, Kyoto |
| 2027-01-19 | Day trip to Nara: Todai-ji and Nara Park. | +81 75 000 0000 | Kamo Garden Inn, Kyoto |
| 2027-01-20 | Train to Kansai International Airport. Depart Japan for New Delhi. | | |
