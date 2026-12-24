"""Resumable upload of the zipped web/out to Hostinger (one large request fails).

  UP_URL, UP_AUTH, UP_REST = url, auth_key, rest_auth_key from hosting_files_generate-upload-url
  python tools/upload.py build.zip      -> public_html/perfecplan-build.zip
"""
import os, sys, time
from urllib.request import Request, urlopen
f = sys.argv[1]; size = os.path.getsize(f); u = os.environ["UP_URL"] + "/perfecplan-build.zip?override=true"
H = {"X-Auth": os.environ["UP_AUTH"], "X-Auth-Rest": os.environ["UP_REST"], "Tus-Resumable": "1.0.0"}
offset = lambda: int(urlopen(Request(u, method="HEAD", headers=H), timeout=60).headers["Upload-Offset"])
urlopen(Request(u, method="POST", headers={**H, "Upload-Length": str(size), "Upload-Offset": "0"}), timeout=60)
off = fails = 0; CH = 8 << 20
with open(f, "rb") as fh:
    while off < size:
        fh.seek(off); b = fh.read(CH)
        try:
            r = urlopen(Request(u, data=b, method="PATCH", headers={**H, "Content-Type": "application/offset+octet-stream", "Upload-Offset": str(off)}), timeout=300)
            off = int(r.headers.get("Upload-Offset", off + len(b))); fails = 0
            if (off // CH) % 6 == 0: print(off * 100 // size, "%", flush=True)
        except Exception as e:
            fails += 1; print("retry", fails, e, flush=True)
            if fails > 8: sys.exit("too many failures")
            time.sleep(3 * fails)
            try: off = offset()
            except Exception as e2: print("no offset yet:", e2)
print("DONE", off, size)
