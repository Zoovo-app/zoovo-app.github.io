'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"favicon.png": "b6010005d44ac30589dddf39ddffdee1",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"flutter_bootstrap.js": "5da18ddcfe23b04b0b8a3b53895e338d",
"pictures/bird.webp": "ce6d7dc5ac435bccfcffd7b2eb60ceef",
"pictures/dog.webp": "9ca7f1c353e1ab71e699a82ad252c4cf",
"pictures/sign-up.webp": "bd7b1668669dc22818e5381b38a77faf",
"pictures/about-you.webp": "fcf3a9c31c161dc6e22cae8d68fd51a5",
"pictures/cat.webp": "fd69bc60a29a2a7cac19079a862d3c46",
"pictures/sign-in.webp": "022d66b5b683525506cc1a3b4ed8a882",
"assets/NOTICES": "5e2ca0a15a07d59de6da31a56e63e806",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/AssetManifest.bin": "4e9e69945bbc8b718d95e196e796ab93",
"assets/assets/google_fonts/Fredoka-SemiBold.ttf": "42e797529b29a7e4e713986d00886b40",
"assets/assets/google_fonts/Lato-Black.ttf": "e4761ffc88612804b80b94f7db706b43",
"assets/assets/google_fonts/Lato-Bold.ttf": "ab7fa194aa31081f45ba4e69687525b1",
"assets/assets/google_fonts/Lato-Light.ttf": "ee3cb139b70559ed69cb12b9bcce3816",
"assets/assets/google_fonts/Fredoka-Light.ttf": "d83141e777d4f9e0a943cb8c14a11de5",
"assets/assets/google_fonts/Fredoka-Bold.ttf": "14f50f59f9d690cfc1f38aa8fede8ff9",
"assets/assets/google_fonts/Lato-Regular.ttf": "053033d0cdc69c8b6e7b96fb74296793",
"assets/assets/google_fonts/licenses/OFL-Lato.txt": "39591640d6982378c43eba1db4b68e12",
"assets/assets/google_fonts/licenses/OFL-Fredoka.txt": "21f5400ba551814c8028ea26b498ef51",
"assets/assets/google_fonts/Fredoka-Medium.ttf": "c2036c5973933892d1fa775b718a5d91",
"assets/assets/google_fonts/Lato-Italic.ttf": "6648faae3d57ff7438a118c04d803da9",
"assets/assets/google_fonts/Fredoka-Regular.ttf": "d38a62f7b78fae82f9c5f1dcf3fc2b0d",
"assets/assets/images/icon_verified_check.svg": "004ae36977e577c7c93cbc7d8d20f724",
"assets/assets/images/zoovo_logo_text.png": "52a0a3f99cb99ca690105859e4e9c4d2",
"assets/assets/images/home_tile_cats.png": "7d2fa6c9b0b9f88d048bc559ac62a246",
"assets/assets/images/paw_heart_outline.svg": "1eddccd6e78a7759ec981662ceecd2f5",
"assets/assets/images/post_card_avatar_badge.png": "373f31242ae4e9a3070352d4d53cd1a9",
"assets/assets/images/home_tile_playdates.png": "1a63edbba28565d5026fca3d676bb153",
"assets/assets/images/paw_heart.svg": "c1bd0fb38bbeb15c04a35dd987865eb0",
"assets/assets/images/nav_shop.svg": "8cc651e89dd6270f60109d91ba73964b",
"assets/assets/images/nav_home.svg": "48abe25011106c10714e30f3bb6c7da1",
"assets/assets/images/icon_google.svg": "8f959ed2408374e15f26072f2b016025",
"assets/assets/images/msg_send_paw.png": "8d86db977b42e47930ebd422fd13095b",
"assets/assets/images/signin_dog_button_deco.png": "4b2ac4b88244607f6c7fc640d9beb224",
"assets/assets/images/nav_profile.svg": "b040c5fe91c93c047490709d044d98b8",
"assets/assets/images/pet_hero_cat.png": "37c54852056cf5833842d0a4e04bd5b3",
"assets/assets/images/cat_mascot.png": "b748064c33436fbc9159ddaf3ca7ce1a",
"assets/assets/images/home_tile_professionals.png": "1219fa876b51d2b9626ca9520100fa19",
"assets/assets/images/dog_shape.png": "4052d97f32f45a7e86364cc5368f708c",
"assets/assets/images/paw_pattern.png": "87edda3436b64e7c11544828b27f7b76",
"assets/assets/images/pet_type_cat.svg": "940d789c94b689a8ebeb22f7d54fb23a",
"assets/assets/images/pet_type_dog.svg": "2f6b4a375ec790273cc4afb5cae0bfac",
"assets/assets/images/home_filter_paw_fab.svg": "cfc2355b48aaefedd80c0474015f1df1",
"assets/assets/images/home_tile_dogs.png": "c4fcefedf6bc042c72330451a0285724",
"assets/assets/images/bubble_paw.png": "e1f83210f9cd3e0912e9e3c24d91cd22",
"assets/assets/images/zoovo_logo_navy.webp": "bed480767aaf8b5dcd4d586948968fc6",
"assets/assets/images/signin_header_wave.png": "34bdaae64fb13dbc3e805cc42b45ef8a",
"assets/assets/images/comment_paw.svg": "29a6a91aac44f013fb8a6fe9680e7345",
"assets/assets/images/cat_deco_side.png": "fe8f68742dbdb014ebc33a0bcfe2d5c8",
"assets/assets/images/photo_picker_placeholder.png": "702850d2736d0e0d5f6e0929b6d921cd",
"assets/assets/images/post_card_paw.svg": "d04e94a91df2e7665e23f5a17867f3bb",
"assets/assets/images/msg_cat_header.png": "d1b68889236be42bb369450ecccc736f",
"assets/assets/images/msg_bird_mascot.png": "0a6a49501dc8fb85b612cce062d7c240",
"assets/assets/images/icon_pet_turtle.svg": "dac5d7ea7e4671d4e090aa3be3caba9e",
"assets/assets/images/icon_apple.svg": "03121465d04c9a78a9100b31e3232e9b",
"assets/assets/images/pet_type_turtle.svg": "6873bd9f10fd6c000f62159b95e03036",
"assets/assets/images/pet_footer_wave.svg": "a98f1acedef3a5c764a23cce27948a80",
"assets/assets/images/pet_hero_dog.png": "5ff5c59bc6cc4ce11789cf728040648d",
"assets/assets/images/notif_header_dog.png": "134f745868571bbff18c09c23f571147",
"assets/assets/images/post_card_location_pin.svg": "6f3927e93656604364e1ca79393dc9cf",
"assets/assets/images/comment_send_message.svg": "97cddcb869195c4367b6c492717d9a5b",
"assets/assets/images/signup_bone_button_blank.svg": "152fdeb63238606b2d960a2494563927",
"assets/assets/images/notif_logo_zoovo.png": "1b3d28d8c057fca050828f5da5334a5f",
"assets/assets/images/post_card_comment.svg": "3c59dea2061a7275ff68d04f1fc8f964",
"assets/assets/images/home_search_glass.svg": "a17511e2fbd26116d34a13613bf16c9e",
"assets/assets/images/home_tile_other.png": "702850d2736d0e0d5f6e0929b6d921cd",
"assets/assets/images/nav_services_dogs.png": "18386da4d6edcf88fa2706b764f826e9",
"assets/assets/images/icon_gallery.svg": "d940a25dac60280afa3dd4c0cca43aa5",
"assets/assets/images/zoovs_palette_icon-2fa81d.png": "8a466a734253d721739884206d54dba0",
"assets/FontManifest.json": "7a93a23485b68f4ee54f551b0a046eee",
"assets/AssetManifest.json": "2e9c4df93bbe2a2f123933ffe42acfec",
"assets/fonts/MaterialIcons-Regular.otf": "eec12b47c11f3b9a5b0e955746244317",
"assets/AssetManifest.bin.json": "d7e41aa7e62431676d898a52e33f56a5",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"index.html": "c5c6b1f7e97ea5fa78ae4ec885571f92",
"/": "c5c6b1f7e97ea5fa78ae4ec885571f92",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"main.dart.js": "c9e3c4ac1523ad47038ae98e9a5cd250",
"manifest.json": "10fa1886363c3e5d4face4c1b117e236",
"icons/Icon-512.png": "8fd30aece2b3e4d05f1a79e9d31f9d13",
"icons/Icon-maskable-512.png": "79441b3cea510f0e94ef9b61c0ebd224",
"icons/Icon-maskable-192.png": "239d14c4160c3a7f857cbc8535e98e81",
"icons/Icon-192.png": "ffa7ac76cf97c859881b7363b9e4367f",
"version.json": "1077a105f141d6f4b91523d0b793568f"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
