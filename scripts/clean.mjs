// Real addresses and numbers in the examples do not belong in a public repository.
export const clean = (text) =>
  text
    .replace(/[\w.+-]+@(whozzat\.com|walkover\.in)/g, 'user@example.com')
    .replace(/\b91(?!9{10}|8{10})[6-9]\d{9}\b/g, '919XXXXXXXXX')
    .replace(/http:\/\/control\.msg91\.com/g, 'https://control.msg91.com')
    // Cloud keys pasted into an article must never be copied here.
    // The same for VPN keys and the server they open.
    .replace(/((?:private|public)(?:\\?_| )?key\s*[:=]\s*)[A-Za-z0-9+/]{42,}={0,2}/gi, '$1YOUR_VPN_KEY')
    .replace(/(endpoint\s*[:=]\s*)(?:\d{1,3}\.){3}\d{1,3}(:\d+)/gi, '$1203.0.113.10$2')
    .replace(/\bAKIA[0-9A-Z]{16}\b/g, 'YOUR_ACCESS_KEY')
    .replace(/(secret(?:\\?_|[ -])?(?:access(?:\\?_|[ -])?)?key[*:=\s]+)[A-Za-z0-9/+=]{30,}/gi, '$1YOUR_SECRET_KEY');
