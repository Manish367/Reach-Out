import csv, os, dns.resolver

here = os.path.dirname(os.path.abspath(__file__))
src = next((p for p in [os.path.join(here, "startups.csv"),
                        os.path.join(here, "data", "startups.csv"),
                        os.path.join(here, "..", "data", "startups.csv")]
            if os.path.exists(p)), None)
if not src:
    raise SystemExit("startups.csv not found. Put it next to this script or in a data folder.")

out = []
with open(src, encoding="utf-8") as f:
    for r in csv.DictReader(f):
        d = r["domain"]
        if not d:
            out.append([r["startup"], d, "domain unknown", ""]); continue
        try:
            mx = sorted(str(a.exchange).rstrip(".") for a in dns.resolver.resolve(d, "MX"))
            out.append([r["startup"], d, "mx_found", " | ".join(mx)])
        except Exception as e:
            out.append([r["startup"], d, "no_mx_or_error", type(e).__name__])

dest = os.path.join(os.path.dirname(src), "mx_results.csv")
with open(dest, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["startup", "domain", "status", "mx_hosts"]); w.writerows(out)
print(sum(1 for o in out if o[2] == "mx_found"), "of", len(out), "domains have MX records")
print("Saved:", dest)