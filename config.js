/* =========================================================
   DYNASTYVAULT — WEBSITE SETTINGS
   Nabu: sirf is file mein apni details bharo. Website, app aur
   Terms/Privacy/Refund pages sab yahin se padhte hain.
   (Quotes '...' ke andar likhna, baaki kuch mat chhedna.)
   ========================================================= */
window.DV_CONFIG = {
  upi: 'rawatnikk488@okhdfcbank',                   // apna UPI ID — jaise 'nabu@okicici'  (GPay / PhonePe / Paytm → Profile → UPI ID)
  payee: 'DynastyVault',     // UPI app mein customer ko yeh naam dikhega
  whatsapp: '919958019063',              // apna WhatsApp number, 91 ke saath, bina + aur space — jaise '919876543210'
  email: 'rawatnikhil921@gmail.com',                 // support email — jaise 'hello@dynastyvault.in' ya apna Gmail
  owner: 'Nikhil Rawat',                 // aapka poora naam (Terms / Refund page pe dikhta hai — payment ke liye zaroori)
  city: 'Delhi',                  // shehar aur state — jaise 'Dehradun, Uttarakhand'
  server: 'https://dynastyvault-server.onrender.com',                // Render wale server ka link (SERVER-SETUP.txt) — jaise 'https://dynastyvault.onrender.com'
                             //   isse: customer ke phone pe automatic voice clone + pakke unlock codes (admin page server se code banata hai)
  paypal: '',                // DUNIYA BHAR SE PAYMENT: apna PayPal.me naam — jaise 'naburawat' (paypal.me/naburawat)
                             //   bahar ke customer QR scan karke card/PayPal se apni currency mein pay karte hain, aapko rupaye milte hain
  razorpay: {               // ⭐ EK SCANNER INDIA + DUNIYA: Razorpay Payment Page ke links (PEHLE-PADHO → Step 1)
    royal: 'https://rzp.io/rzp/5K7DrOO', //   Royal ₹999 Payment Page
    voicepack: '',           //   Voice Story Pack ₹99
    gift: '',                //   Gift Box ₹1,499
    any: ''                  //   koi bhi amount wala page (baaki sab ke liye)
  },                         //   bahar ke liye alag dollar page ho toh: royal_usd: 'https://rzp.io/rzp/xyz'
  supabase: {                // OPTIONAL — CUSTOMER LOGIN (SUPABASE-SETUP.txt): family data kisi bhi phone par
    url: '',                 //   jaise 'https://abcdxyz.supabase.co'
    anonKey: '',             //   Supabase → Project Settings → API → "anon public" key (yeh key public ho sakti hai)
    google: false,           //   true = "Continue with Google" chalu (SUPABASE-SETUP.txt → Step 7)
    facebook: false          //   true = "Continue with Facebook" chalu (SUPABASE-SETUP.txt → Step 8)
  },
  cloudinary: {              // FREE 25-credit cloud video storage (cross-device video playback)
    cloudName: 'tux6kmik',
    uploadPreset: 'dynastyvault_videos',
    folder: 'dynastyvault'
  },
  secret: '',                // SECURITY: kept secret on Render (UNLOCK_SECRET env var) — never put in public config.js
  adminPin: '',              // SECURITY: kept secret on Render (ADMIN_KEY env var) — never put in public config.js
  demo: false                // true = "Try Royal free (demo)" button dikhega — sirf testing ke liye
};
