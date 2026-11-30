#!/usr/bin/env bash
# Builds the optimized, responsive images in public/img from the original
# phone photos in source-photos/ (not tracked in git).
#
# Each photo becomes three AVIF files (480, 800, and 1200 pixels wide) plus one
# JPEG fallback. All metadata, including GPS location, is removed.
#
# Requires ImageMagick 7 with AVIF support. Usage: scripts/images.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=source-photos
OUT=public/img
mkdir -p "$OUT"

# slug | path under source-photos/
PHOTOS="
range-brass-hood|cooking/IMG_4613.JPEG
wolf-range-herringbone|cooking/8CBCA0E7-DC18-4533-830F-A283EB283952.JPEG
wolf-range-walnut|cooking/FB9B9A0E-433F-45D0-B00E-1F2291B845A5.JPEG
wolf-range-navy|cooking/IMG_4841.JPEG
wolf-rangetop-marble|cooking/IMG_5179.JPEG
wolf-range-estate|cooking/IMG_0429.JPEG
wall-ovens-white|cooking/CAF0F620-8A3B-47BF-9C1F-7777E368544E.JPEG
wolf-range-white|cooking/6254236A-9A11-426F-AF09-1B91C8EA6B50.JPEG
refrigeration-stainless-wine|refrigeration/87971490-6EEB-46D0-8A2A-5686A9D10A48.JPEG
refrigeration-oak-wine|refrigeration/ED38BE3D-C64F-42BD-8775-1D24C4BC351E.JPEG
wine-column-black|refrigeration/IMG_2832.JPEG
refrigeration-black-panels|refrigeration/IMG_4900.JPEG
refrigeration-armoire|refrigeration/IMG_0430.JPEG
refrigeration-navy|refrigeration/IMG_4614.JPEG
refrigeration-white-wine|refrigeration/A5D8368F-137E-48B6-87CF-5410D338870A.JPEG
refrigeration-bronze|refrigeration/IMG_2687.JPEG
refrigeration-driftwood|refrigeration/IMG_2951.JPEG
refrigeration-white-panels|refrigeration/F594035E-769A-4A4E-A950-2F95366D3FB4.JPEG
dishwasher-carved-panel|cleaning/6F502F15-1FE8-4EA7-84B1-EE6C8928BD22.JPEG
dishwasher-sage-panel|cleaning/ABDAAEC7-AEA5-45EA-A986-0D043197AA4B.JPEG
"

for row in $PHOTOS; do
  slug=${row%%|*}
  file=$SRC/${row#*|}
  for w in 480 800 1200; do
    magick "$file" -auto-orient -strip -resize "${w}x" -quality 52 "$OUT/$slug-$w.avif"
  done
  magick "$file" -auto-orient -strip -resize 800x -interlace JPEG -quality 76 "$OUT/$slug-800.jpg"
  echo "built $slug"
done

# Social sharing image, 1200 x 630.
magick "$SRC/cooking/IMG_4613.JPEG" -auto-orient -strip -resize 1200x \
  -gravity center -crop 1200x630+0+60 +repage -quality 80 "$OUT/og.jpg"
echo "built og.jpg"
