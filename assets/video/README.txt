Site videos live in THIS folder (assets/video/), named v1.mp4 to v4.mp4.

They appear on products.html, in the Gallery section under the photos.
Nowhere else on the site.

IMPORTANT: videos go in assets/video/, NOT in assets/img/gallery/.
That folder is for photos only.


CURRENTLY IN USE
  v1.mp4   848 x 478    landscape    5s     Laying the sheet on site
  v2.mp4   848 x 480    landscape    9s     Sheet in use during work
  v3.mp4   720 x 1280   portrait     31s    Protection sheet on site
  v4.mp4   478 x 850    portrait     15s    Sheet in place during work


REPLACING OR ADDING A VIDEO
  1. Put the MP4 in this folder.
  2. In products.html, find the <video> block and point the <source src="...">
     at your filename.
  3. Update the width and height on that <video> tag to the real pixel size of
     the file. If these are wrong the page jumps about while loading.
  4. Update the <figcaption> underneath it.

  No poster image is needed - the browser shows the first frame automatically.


FORMAT
  MP4 with H.264 video and AAC audio. This is what phones record by default,
  so a clip straight off a phone normally works as-is.

FILE SIZE
  Keep each file under about 10 MB. Anything larger is slow on mobile data.
  A 15-30 second clip is usually plenty. If a file is too big, trim the length
  first - that cuts size more than anything else.

ORIENTATION
  Both landscape and portrait work. The videos are laid out two per row, so
  keep them paired by shape - two landscape on one row, two portrait on the
  next - and each row stays level.
