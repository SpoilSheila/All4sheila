/* config.js - the ONLY file you edit for settings. */
window.SITE_OVERRIDES = {
  requireLogin: false,
  memberDomain: "sheila.example.com",
  accounts: { superAdmin: "superadmin", goddess: "sheila" },
  currency: "£",
  dm: "https://x.com/all4sheila",

  // Every payment goes to her YouPay.
  links: {
    youpay: "https://youpay.me/all4sheila",
    fund: "https://youpay.me/all4sheila/fund/first-home-fund",
    throne: "https://throne.com/all4sheila",
    sextpanther: "https://www.sextpanther.com/all4sheila"
  },

  // First Home Fund progress bar: set goal (e.g. 5000) and update raised by hand. goal 0 hides the bar.
  fund: { goal: 0, raised: 0, presets: [10, 25, 50] },

  // Optional later: your own Agora App ID for big-audience live.
  live: { agoraAppId: "" },

  // Paste the Firebase web config of the NEW goddess-sheila project here (see SETUP-SHEILA.md). null = demo mode.
  firebase: {
    apiKey: "AIzaSyB_By5ChzNP6-QCn5KdQRK9SoahlBfXFcQ",
    authDomain: "sheila-4562c.firebaseapp.com",
    projectId: "sheila-4562c",
    storageBucket: "sheila-4562c.firebasestorage.app",
    messagingSenderId: "721359520463",
    appId: "1:721359520463:web:814956ce0337bfaf50edba"
  },

  // PRICES in pounds (£) for each photo download. Edit the numbers freely.
  products: {
    pic01: { name: "Kneel closer: floral dress, sole up", price: 12, suffix: " — full-resolution, no watermark" },
    pic02: { name: "Pyjama morning, eyes only on you", price: 15, suffix: " — full-resolution, no watermark" },
    pic03: { name: "Red lips, bare sole. Look, but earn it", price: 15, suffix: " — full-resolution, no watermark" },
    pic04: { name: "Cherry tips, close enough to worship", price: 10, suffix: " — full-resolution, no watermark" },
    pic05: { name: "Soft touch, slow tease", price: 10, suffix: " — full-resolution, no watermark" },
    pic06: { name: "Leopard lounge: your view from the floor", price: 12, suffix: " — full-resolution, no watermark" },
    pic07: { name: "Midnight black, a look that costs you", price: 20, suffix: " — full-resolution, no watermark" },
    pic08: { name: "Soft pink, a stolen glance", price: 12, suffix: " — full-resolution, no watermark" },
    pic09: { name: "Purple hour", price: 12, suffix: " — full-resolution, no watermark" },
    pic10: { name: "Striped knit, serious eyes", price: 8, suffix: " — full-resolution, no watermark" },
    pic11: { name: "Maid for your devotion", price: 10, suffix: " — full-resolution, no watermark" }
  }
};
