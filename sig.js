/* iMS Signature Studio: builds the IMS Tech Global email signature.
   Kept compact on purpose: new Outlook / Outlook on the web cut signatures at about 8,192 characters. */
(function (root) {
  var BASE = "https://smfardin17.github.io/ims-signature/";
  var TILE_V = "2"; // raise this after replacing a business icon, so browsers and mail apps fetch the new one
  var F = "font-family:'Segoe UI',Arial,sans-serif;";
  var INK = "#141A3A", SLATE = "#4F587F", INDIGO = "#5252EA", LINE = "#E1E4F8";
  var SITE = "https://www.imstechglobal.com";
  var PRIVACY = SITE + "/Privacy.dc.html";
  // Official links only (imstechglobal.com/Portfolio.dc.html). null = no link.
  var BIZ = [
    ["ims-os", "iMS OS", "https://www.ims-os.com/"],
    ["carbonos", "CarbonOS", "https://www.carbon-os.uk/"],
    ["vericert", "Vericert", null],
    ["pro-assess", "Pro Assess AI", null],
    ["trading-platform", "Trading Platform", "https://otp.imssystems.tech/auth/login"],
    ["gn-one", "GN One", "https://gnone.co.uk/"],
    ["recruit-local", "Recruit Local", "https://rl.imssystems.tech/"],
    null, // divider between platforms and AI
    ["alice", "ALICE", null],
    ["cara", "CARA AI", null]
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function telOf(phone) { return String(phone || "").replace(/[^\d+]/g, ""); }

  function tiles() {
    var out = "";
    for (var i = 0; i < BIZ.length; i++) {
      var b = BIZ[i];
      if (!b) {
        out += '<td style="padding:0 10px 0 4px"><div style="width:1px;height:20px;background:' + LINE + '"></div></td>';
        continue;
      }
      var last = i === BIZ.length - 1;
      var img = '<img src="' + BASE + 'a/t/' + b[0] + '.png?v=' + TILE_V + '" width="28" height="28" alt="' + b[1] +
        '" title="' + b[1] + '" style="display:block;border:0;border-radius:6px">';
      if (b[2]) img = '<a href="' + b[2] + '" style="display:block;border-radius:6px">' + img + '</a>';
      out += '<td style="padding-right:' + (last ? 0 : 6) + 'px">' + img + '</td>';
    }
    return out;
  }

  // p: {name, title, company, phone, email, booking, photoUrl}
  function build(p) {
    var name = esc(p.name), title = esc(p.title), company = esc(p.company || "IMS Tech Global");
    var phone = esc(p.phone), email = esc(p.email);
    // "Book a meeting" appears only when the person gives a booking link.
    // Anything is accepted; "https://" is added when the link has no web address prefix, so it still opens.
    var bk = String(p.booking || "").trim();
    if (bk && !/^(https?:|mailto:|tel:)/i.test(bk)) bk = "https://" + bk.replace(/^\/+/, "");
    var booking = bk ? esc(bk) : "";
    var t = F + "font-size:13px;line-height:22px;color:" + SLATE;
    var lab = F + "font-size:12px;line-height:22px;font-weight:700;color:" + INK + ";padding-right:8px";
    var link = 'style="color:' + SLATE + ';text-decoration:none"';
    var strong = 'style="color:' + INDIGO + ';font-weight:700;text-decoration:none"';
    return '' +
'<table cellpadding="0" cellspacing="0" border="0" width="600" style="width:600px">' +
'<tr><td><table cellpadding="0" cellspacing="0" border="0" width="600">' +
'<tr><td width="252" valign="top"><img src="' + esc(p.photoUrl) + '" width="116" height="116" alt="' + name +
  '" style="display:block;border:0;border-radius:8px"></td>' +
'<td rowspan="2" width="1" style="background:' + LINE + '"></td>' +
'<td valign="top" style="padding-left:32px"><table cellpadding="0" cellspacing="0" border="0">' +
'<tr><td valign="top" style="' + lab + '">M</td><td style="' + t + '"><a href="tel:' + telOf(p.phone) + '" ' + link + '>' + phone + '</a></td></tr>' +
'<tr><td valign="top" style="' + lab + '">E</td><td style="' + t + '"><a href="mailto:' + email + '" ' + link + '>' + email + '</a></td></tr>' +
'<tr><td valign="top" style="' + lab + '">A</td><td style="' + t + '">The HIVE, Spindles Town Centre,<br>Oldham, OL1 1HD</td></tr>' +
'</table><div style="' + F + 'font-size:13px;line-height:22px;padding-top:12px;color:' + LINE + '">' +
  '<a href="' + SITE + '" ' + strong + '>imstechglobal.com</a>' +
  (booking ? '&nbsp;&nbsp;|&nbsp;&nbsp;<a href="' + booking + '" ' + strong + '>Book a meeting&nbsp;&rarr;</a>' : '') +
  '</div></td></tr>' +
'<tr><td valign="bottom" style="padding-top:20px">' +
  '<div style="' + F + 'font-size:22px;line-height:26px;font-weight:700;color:' + INK + '">' + name + '</div>' +
  '<div style="' + F + 'font-size:13px;line-height:19px;color:' + SLATE + ';padding-top:4px">' + title + '<br>' + company + '</div></td>' +
'<td valign="bottom" style="padding:20px 0 0 32px">' +
  '<div style="' + F + 'font-size:10px;line-height:14px;font-weight:700;letter-spacing:1.4px;color:' + SLATE + ';padding-bottom:8px">OUR BUSINESSES</div>' +
  '<table cellpadding="0" cellspacing="0" border="0"><tr>' + tiles() + '</tr></table></td></tr>' +
'</table></td></tr>' +
'<tr><td style="padding-top:26px"><a href="' + SITE + '" style="display:block;border-radius:8px"><img src="' + BASE +
  'a/banner.gif" width="600" height="104" alt="IMS Tech Global. Technology for global impact. Built around people." style="display:block;border:0;border-radius:8px"></a></td></tr>' +
'<tr><td style="' + F + 'font-size:10.5px;line-height:16px;color:' + SLATE + ';padding-top:14px">' +
  '<b style="color:' + INK + ';font-weight:600">IMS Tech Global, a UK technology group with a human centre.</b>&nbsp;&nbsp;' +
  '<a href="' + PRIVACY + '" style="color:' + SLATE + '">Privacy notice</a></td></tr>' +
'</table>';
  }

  function page(p) {
    return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>' + esc(p.name) +
      ' · IMS Tech Global · Email Signature</title></head>\n<body style="margin:0;padding:24px;background:#ffffff">\n' +
      '<!-- IMS TECH GLOBAL SIGNATURE: START -->\n' + build(p) + '\n<!-- IMS TECH GLOBAL SIGNATURE: END -->\n</body></html>\n';
  }

  // Photo file name from the email. IMS addresses keep the short form (name.png);
  // other addresses add the domain (name-gmail-com.png) so two people never share a file.
  function slugOf(email) {
    var e = String(email || "").trim().toLowerCase(), at = e.lastIndexOf("@");
    var local = at >= 0 ? e.slice(0, at) : e, domain = at >= 0 ? e.slice(at + 1) : "";
    var s = (domain === "imssystems.tech" || !domain) ? local : local + "-" + domain;
    return s.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  }

  var api = { build: build, page: page, slugOf: slugOf, BASE: BASE, LIMIT: 8192 };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.IMSSig = api;
})(this);
