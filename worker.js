// 301 www. and http:// to the canonical https://shadikibaraat.com, then serve static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.shadikibaraat.com' || url.protocol === 'http:') {
      url.hostname = 'shadikibaraat.com';
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    out.headers.set('X-Content-Type-Options', 'nosniff');
    out.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    out.headers.set('X-Frame-Options', 'SAMEORIGIN');
    out.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    return out;
  },
};
