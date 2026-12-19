# Crunch by Mom – Netlify-ready website

## Run locally
1. Install Node.js LTS.
2. Extract this ZIP.
3. Open the folder that contains `package.json` in VS Code.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build and deploy to Netlify
- Push this folder to a GitHub repository, then import it in Netlify.
- Build command: `npm run build`
- Publish directory: `dist`
- Or run `npm run build` and drag the generated `dist` folder into Netlify Drop.

## WhatsApp
The WhatsApp enquiry number is configured in `src/main.jsx` as `919553217055` (country code + India number).

## Product photo mapping included
- Karam Podi: `public/images/karam-podi.jpg`
- Idli Podi: `public/images/idli-podi.jpg`
- Curry Leaf Powder: `public/images/curry-leaf-powder.jpg`
- Gavvalu: `public/images/gavvalu.jpg`
- Karapusa: `public/images/karapusa.jpg`
- Rava Laddu: `public/images/rava-laddu.jpg`
- Bellam Gavvalu: `public/images/bellam-gavvalu.jpg`
- Aaviri Vadiyalu: `public/images/aaviri-vadiyalu.jpg`
- Curd Chillies (Majjiga Mirapakayalu): `public/images/curd-chillies.jpg`
- Homepage hero photograph: `public/images/home-hero.png`
- Curd Chillies: `public/images/curd-chillies.jpg`
- Papad: `public/images/papad.jpg`

The uploaded image `kandi-podi-reference-duplicate.jpg` is retained as a reference, but it appears to duplicate the Idli Podi photo. Kandi Podi, Sunnundalu, Ariselu, and Pachadulu therefore show photo placeholders until their correct photos are supplied.

## Add photos later
1. Put each new photo inside `public/images/`.
2. Open `src/main.jsx`.
3. Find the relevant product in `seedProducts`.
4. Set its `image` to `/images/your-file-name.jpg` and remove `missing:true`.
5. For a new product, add another object with a unique `id`, `name`, `category`, `desc`, and `image`.

Categories supported: Vadiyalu, Pachadulu, Sweets, Powders, Snacks.
The simple photo manager in the site can add products in the current browser only; it is not a cloud admin database.


## Remaining Vadiyalu photos (ready for you to add)
The following products already appear in the Vadiyalu category with clean photo placeholders:
- Rice Vadiyalu
- Black Gram Vadiyalu
- Onion Vadiyalu
- Pumpkin Vadiyalu
- Ash Gourd Vadiyalu

After extracting the ZIP, copy each photo into `public/images/`, then edit the matching product in `src/main.jsx`. Replace `image:null, missing:true` with `image:'/images/your-photo-name.jpg'`. Keep the product names as they are, or change them if your exact product names differ.

## Layout notes
The catalogue uses responsive product cards: four columns on wide desktop screens, three on medium screens, and two on mobile. Product photos use a consistent image frame so landscape and portrait photos do not distort the cards.


## Add the remaining Vadiyalu photographs
The Vadiyalu catalogue already contains photo-ready placeholders for Rice Vadiyalu, Black Gram Vadiyalu, Onion Vadiyalu, Pumpkin Vadiyalu and Ash Gourd Vadiyalu. After extracting the ZIP, copy a product photo into `public/images/` and update that product's `image` value in `src/main.jsx` to `/images/your-file-name.jpg`. Remove `missing:true` if present.

The homepage hero uses `public/images/home-hero.png`. You can replace it with your own kitchen/product photo later while keeping the same filename.
