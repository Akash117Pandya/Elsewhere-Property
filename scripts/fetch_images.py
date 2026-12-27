"""Download and optimise every photo used by Elsewhere into public/images.

Images are cached by source URL so that repeated photos are not fetched twice.
Run from the project root: python scripts/fetch_images.py
"""
import concurrent.futures
import os
import shutil
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
CACHE = os.path.join(ROOT, ".preview", "cache")
os.makedirs(OUT, exist_ok=True)
os.makedirs(os.path.join(OUT, "properties"), exist_ok=True)
os.makedirs(os.path.join(OUT, "destinations"), exist_ok=True)
os.makedirs(CACHE, exist_ok=True)


def unsplash(pid, w=1600):
    return f"https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&w={w}&q=80"


def pexels(pid, w=1600):
    return f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w={w}"


# Short Unsplash codes used across the data files.
U = {
    "home-pool": "1600585154340-be6161a56a0c",       # 00
    "villa-white": "1600596542815-ffad4c1539a9",      # 01
    "villa-pool-white": "1602343168117-bb8ffe3e2e9f", # 51
    "villa-tropical": "1564013799919-ab600027ffc6",   # 31
    "living-poolside": "1600573472592-401b489a3cdc",  # 09 (not always used)
    "living-earthy": "1600566753086-00f18fb6b3ea",    # 04
    "living-gallery": "1600210492486-724fe5c67fb0",   # 05
    "dining-modern": "1600607687920-4e2a09cf159d",    # 06
    "living-glass": "1600607687939-ce8a6c25118c",     # 07
    "bath-dark": "1600566752355-35792bedcfea",        # 08
    "bed-boho": "1615874959474-d609969a20ed",         # 10
    "bed-grey": "1616594039964-ae9021a400a0",         # 11
    "living-neutral": "1616486338812-3dadae4b4ace",   # 12
    "living-boho": "1618221195710-dd6b41faaea6",      # 13
    "living-teal": "1554995207-c18c203602cb",         # 14
    "apt-warm": "1522708323590-d24dbb6b0267",         # 15
    "living-plants": "1502672260266-1c1ef2d93688",    # 16
    "bed-classic": "1505693416388-ac5ce068fe85",      # 17
    "room-wood": "1582719478250-c89cae4dc85b",        # 18
    "resort-pool-dusk": "1540541338287-41700207dee6", # 22
    "pool-ocean-dusk": "1584132967334-10e028bd69f7",  # 23
    "room-cream": "1590490360182-c33d57733427",       # 25
    "beach-house": "1571003123894-1f0594d2b5d9",      # 26
    "cabin-forest": "1587061949409-02df41d5e562",     # 27
    "bed-mountain": "1596394516093-501ba68a0ba6",     # 28
    "bath-white": "1584622650111-993a426fbf0a",       # 29
    "kitchen-white": "1556911220-bff31c812dba",       # 30
    "villa-river": "1512917774080-9991f1c4c750",      # 32
    "goa-beach": "1512343879784-a960bf40e7f2",        # 36
    "taj": "1524492412937-b28074a5d7da",              # 37
    "hawa-mahal": "1477587458883-47145ed94245",       # 39
    "houseboat": "1593693397690-362cb9666fc2",        # 43
    "lodge-dark": "1600585154526-990dced4db0d",       # 45
    "courtyard-tree": "1600607688969-a5bfcd646154",   # 46
    "arches-living": "1600210491892-03d54c0aaf87",    # 48
    "glass-pool": "1600573472550-8090b5e0745e",       # 49
    "estate-pool": "1613490493576-7fde63acd811",      # 02
    "living-courtyard": "1604014237800-1c9102c219da", # 54
    "bed-glass": "1600566753051-f0b89df2dd90",        # 55
    "garden-house": "1600607688960-e095ff83135c",     # 58
    "living-indian": "1615529182904-14819c35db37",    # 59
    "loft-bright": "1613545325278-f24b0cae1224",      # 60
    "backwaters": "1590050752117-238cb0fb12b1",       # 65
    "ladakh-road": "1581793745862-99fde7fa73d2",      # 64
    "houseboat-glow": "1602216056096-3b40cc0c9944",   # 42 (mislabelled earlier, actually a houseboat)
}

FILES = {
    # Hero, editorial and auth imagery
    "site/hero-main.jpg": unsplash(U["villa-tropical"], 1800),
    "site/hero-houseboat.jpg": unsplash(U["houseboat"], 1200),
    "site/auth-pool.jpg": unsplash(U["pool-ocean-dusk"], 1600),
    "site/story-home.jpg": unsplash(U["home-pool"], 1600),
    "site/host-home.jpg": unsplash(U["courtyard-tree"], 1600),
    "site/editorial-terrace.jpg": unsplash(U["living-boho"], 1200),
    "site/editorial-courtyard.jpg": unsplash(U["living-neutral"], 1200),
    "site/dining.jpg": unsplash(U["kitchen-white"], 1200),
    # Destinations
    "destinations/goa.jpg": unsplash(U["goa-beach"]),
    "destinations/udaipur.jpg": pexels(21382502),
    "destinations/munnar.jpg": pexels(32262520),
    "destinations/alleppey.jpg": unsplash(U["backwaters"]),
    "destinations/jaipur.jpg": unsplash(U["hawa-mahal"]),
    "destinations/manali.jpg": pexels(36721865),
    "destinations/rishikesh.jpg": pexels(38236787),
    "destinations/mumbai.jpg": pexels(35709783),
    "destinations/bengaluru.jpg": pexels(40535410),
    "destinations/ladakh.jpg": unsplash(U["ladakh-road"]),
    "destinations/coorg.jpg": pexels(38573596),
    "destinations/pondicherry.jpg": pexels(18447449),
}

# Image keys for each property. The first image is the cover photo.
PROPERTY_IMAGES = {
    "p01": ["villa-tropical", "living-glass", "living-boho", "bed-grey", "bath-dark"],
    "p02": ["villa-white", "living-earthy", "bed-boho", "living-teal", "bath-white"],
    "p03": ["living-neutral", "apt-warm", "bed-classic", "kitchen-white"],
    "p04": ["living-indian", "room-wood", "bath-white", "room-cream"],
    "p05": ["bed-grey", "bath-white", "bed-classic"],
    "p06": ["bed-mountain", "bed-boho", "living-earthy", "bath-white"],
    "p07": ["cabin-forest", "bed-boho", "dining-modern", "bath-white"],
    "p08": ["houseboat", "houseboat-glow", "room-wood", "bath-white"],
    "p09": ["pool-ocean-dusk", "living-glass", "bed-grey", "bath-dark"],
    "p10": ["arches-living", "living-neutral", "room-wood", "bath-white"],
    "p11": ["courtyard-tree", "living-boho", "bed-boho", "room-cream"],
    "p12": ["home-pool", "living-gallery", "bed-boho", "bath-white"],
    "p13": ["villa-river", "living-teal", "bed-classic", "bath-white"],
    "p14": ["living-plants", "bed-boho", "dining-modern", "bath-dark"],
    "p15": ["glass-pool", "living-teal", "bed-grey", "kitchen-white"],
    "p16": ["garden-house", "living-neutral", "room-wood", "bath-white"],
    "p17": ["loft-bright", "apt-warm", "bed-boho", "bed-classic", "kitchen-white"],
    "p18": ["lodge-dark", "bed-glass", "living-courtyard", "bath-dark"],
    "p19": ["estate-pool", "living-glass", "living-boho", "bed-grey", "kitchen-white"],
    "p20": ["beach-house", "living-gallery", "bed-grey", "bath-dark"],
}

for prop, keys in PROPERTY_IMAGES.items():
    for i, key in enumerate(keys, start=1):
        FILES[f"properties/{prop}-{i}.jpg"] = unsplash(U[key], 1400)


def fetch_source(url):
    cache_path = os.path.join(CACHE, str(abs(hash(url))) + ".jpg")
    if os.path.exists(cache_path) and os.path.getsize(cache_path) > 10_000:
        return url, cache_path
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Elsewhere asset fetch)"})
    with urllib.request.urlopen(req, timeout=40) as res:
        data = res.read()
    with open(cache_path, "wb") as fh:
        fh.write(data)
    return url, cache_path


urls = sorted(set(FILES.values()))
print(f"Fetching {len(urls)} unique photos for {len(FILES)} files...")
cache = {}
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
    futures = {pool.submit(fetch_source, url): url for url in urls}
    for fut in concurrent.futures.as_completed(futures):
        url = futures[fut]
        try:
            _, path = fut.result()
            cache[url] = path
        except Exception as exc:  # noqa: BLE001
            print(f"FAILED {url}: {exc}")

missing = 0
for rel, url in FILES.items():
    dest = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    src = cache.get(url)
    if not src:
        missing += 1
        continue
    shutil.copyfile(src, dest)
    print(f"  {rel:36s} {os.path.getsize(dest) // 1024:4d} KB")

print(f"Done. Missing: {missing}")
