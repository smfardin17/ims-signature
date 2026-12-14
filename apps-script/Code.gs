/**
 * iMS Signature Studio: photo helper (Google Apps Script)
 *
 * Receives a cropped profile photo from iMS Signature Studio and saves it into the
 * GitHub repository, so GitHub Pages can serve it to every email app.
 *
 * Settings live in Project Settings > Script Properties (never in this code):
 *   GITHUB_TOKEN  fine-grained token, repository "ims-signature" only, Contents: Read and write
 *   GITHUB_REPO   smfardin17/ims-signature
 *   ACCESS_CODE   the code you give colleagues together with the Studio link
 */

var MAX_BYTES = 400 * 1024; // a 232x232 PNG is ~30-100 KB

function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var token = props.getProperty("GITHUB_TOKEN");
    var repo = props.getProperty("GITHUB_REPO");
    var code = props.getProperty("ACCESS_CODE");
    if (!token || !repo || !code) return reply({ ok: false, error: "Helper not set up yet (missing Script Properties)." });

    if (String(req.code || "").trim() !== code) return reply({ ok: false, error: "Wrong access code." });

    var email = String(req.email || "").trim().toLowerCase();
    if (!email) return reply({ ok: false, error: "Please enter your email address." });

    var m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(String(req.photo || ""));
    if (!m) return reply({ ok: false, error: "Photo missing or not a PNG." });
    var bytes = Utilities.base64Decode(m[1]);
    if (bytes.length > MAX_BYTES) return reply({ ok: false, error: "Photo is too large." });
    // PNG signature check
    if (!(bytes[0] === -119 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71)) {
      return reply({ ok: false, error: "Photo is not a valid PNG." });
    }

    // Photo file name. IMS addresses keep the short form (name.png); other addresses add the
    // domain (name-gmail-com.png) so two people never share a file. Same rule as slugOf in sig.js.
    var at = email.lastIndexOf("@");
    var local = at >= 0 ? email.slice(0, at) : email, domain = at >= 0 ? email.slice(at + 1) : "";
    var slug = ((domain === "imssystems.tech" || !domain) ? local : local + "-" + domain)
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
    if (!slug) slug = "user-" + new Date().getTime();
    var path = "p/" + slug + ".png";
    var api = "https://api.github.com/repos/" + repo + "/contents/" + path;
    var headers = {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };

    // If the person already has a photo, GitHub needs its "sha" to replace it.
    var sha = null;
    var existing = UrlFetchApp.fetch(api, { method: "get", headers: headers, muteHttpExceptions: true });
    if (existing.getResponseCode() === 200) sha = JSON.parse(existing.getContentText()).sha;

    var body = { message: "Photo for " + slug + " (iMS Signature Studio)", content: m[1] };
    if (sha) body.sha = sha;
    var put = UrlFetchApp.fetch(api, {
      method: "put", headers: headers, contentType: "application/json",
      payload: JSON.stringify(body), muteHttpExceptions: true
    });
    var status = put.getResponseCode();
    if (status !== 200 && status !== 201) {
      return reply({ ok: false, error: "GitHub refused the upload (" + status + "). Ask the Studio owner to check the token." });
    }
    return reply({ ok: true, path: path });
  } catch (err) {
    return reply({ ok: false, error: "Unexpected error: " + err });
  }
}

// A simple GET lets the Studio (and you) check the helper is alive.
function doGet() {
  return reply({ ok: true, service: "iMS Signature Studio photo helper" });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
