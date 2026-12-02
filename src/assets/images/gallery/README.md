# Gallery photos

Drop real photos of Shark's work here (JPG or PNG, any size; the site resizes them).

Good shots, in this order:
1. Front of each branch (3 photos)
2. The printing machines
3. Finished business cards / flyers
4. A banner or roll-up
5. Wedding cards / invitations
6. Bound research papers

Then list them in `gallery` inside `src/data/business.ts`, for example:

```ts
import card1 from '~/assets/images/gallery/cards.jpg';
// ...
gallery: [{ src: card1, alt: { ar: 'كروت شخصية', en: 'Business cards' } }],
```
