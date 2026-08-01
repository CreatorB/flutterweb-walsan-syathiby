'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "15000b04da92de8aef4a346d37811eb1",
"assets/AssetManifest.bin.json": "0f09963b53411e8ccd445eec9594e7e4",
"assets/AssetManifest.json": "1019a849555dbf53e837359dff2ea3ac",
"assets/assets/fonts/Calligrapher.ttf": "8ed2be741c1ac0b652c5d1b91f96ca97",
"assets/assets/fonts/uthmanic_hafs_v20.ttf": "3f345291c97f2eef1e9bb3d946ef3d68",
"assets/assets/icon/icon.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/android-12-branding-dark-ori.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/android-12-branding-dark.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/android-12-branding-ori.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/android-12-branding.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/android-12-splash.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/compass.svg": "5414969787686d65980d43544cc68397",
"assets/assets/images/logo-branding-dark-ori.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/logo-branding-dark.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/logo-branding-ori.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/logo-branding.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/logo.png": "434c2d921552430e51903fe5f040325c",
"assets/assets/images/needle.svg": "8899f282d1cf9118c8f4041ccf38d9ab",
"assets/assets/images/schools.jpeg": "742b608e397a8f724675530cc4d3b103",
"assets/assets/images/syathiby_splash_1152.png": "434c2d921552430e51903fe5f040325c",
"assets/FontManifest.json": "f73b95b0f3b9078eca09ca0efb33f2e1",
"assets/fonts/MaterialIcons-Regular.otf": "2162ecf33489a7bc12d15f6b0c828d0d",
"assets/NOTICES": "2d4f751d36d0435ef1f850fe7d955c4e",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "a403245fe3aa45786cb258ce8399eb8f",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/iconsax_flutter/fonts/FlutterIconsax.ttf": "6ebc7bc5b74956596611c6774d8beb5b",
"assets/packages/youtube_player_flutter/assets/speedometer.webp": "50448630e948b5b3998ae5a5d112622b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets.zip": "b4b6781fc5023f9aa517c9a3d429b770",
"canvaskit/canvaskit.js": "66177750aff65a66cb07bb44b8c6422b",
"canvaskit/canvaskit.js.symbols": "48c83a2ce573d9692e8d970e288d75f7",
"canvaskit/canvaskit.wasm": "1f237a213d7370cf95f443d896176460",
"canvaskit/chromium/canvaskit.js": "671c6b4f8fcc199dcc551c7bb125f239",
"canvaskit/chromium/canvaskit.js.symbols": "a012ed99ccba193cf96bb2643003f6fc",
"canvaskit/chromium/canvaskit.wasm": "b1ac05b29c127d86df4bcfbf50dd902a",
"canvaskit/skwasm.js": "694fda5704053957c2594de355805228",
"canvaskit/skwasm.js.symbols": "262f4827a1317abb59d71d6c587a93e2",
"canvaskit/skwasm.wasm": "9f0c0c02b82a910d12ce0543ec130e60",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "434c2d921552430e51903fe5f040325c",
"firebase-messaging-sw.js": "d80595efee942ee8a82112a891d98e55",
"flutter.js": "f393d3c16b631f36852323de8e583132",
"flutter_bootstrap.js": "265152a0af3b4741314e5adc937fc40a",
"htaccess": "d69ff36c6c4fa610c931a1b2de42875a",
"icons/Icon-192.png": "434c2d921552430e51903fe5f040325c",
"icons/Icon-512.png": "434c2d921552430e51903fe5f040325c",
"icons/Icon-maskable-192.png": "434c2d921552430e51903fe5f040325c",
"icons/Icon-maskable-512.png": "434c2d921552430e51903fe5f040325c",
"index.html": "aec4b7608bc0c703019686d057dab5a0",
"/": "aec4b7608bc0c703019686d057dab5a0",
"main.dart.js": "9e9396385be7253fcf227a816b356513",
"manifest.json": "313fa4c812ce8e65b08bf43c232c9233",
"splash/img/dark-1x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/dark-2x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/dark-3x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/dark-4x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/light-1x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/light-2x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/light-3x.png": "434c2d921552430e51903fe5f040325c",
"splash/img/light-4x.png": "434c2d921552430e51903fe5f040325c",
"version.json": "0081456dc636f5e71a139e274aa57b5c"};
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
