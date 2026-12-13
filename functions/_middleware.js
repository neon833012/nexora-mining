export async function onRequest(context) {
  const cf = context.request && context.request.cf;
  const country = String(
    (cf && cf.country) ||
    context.request.headers.get('cf-ipcountry') ||
    ''
  ).trim().toUpperCase();

  if ((cf || country) && country !== 'IN') {
    return new Response(
      '<!doctype html><html><head><meta charset="utf-8"><title>Access Restricted</title></head><body style="background:#030712;color:#f8fafc;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;text-align:center"><div><h2 style="color:#00F0FF;margin-bottom:8px">Access Restricted</h2><p style="color:#94A3B8;font-size:14px">This platform is strictly available within India only.</p></div></body></html>',
      {
        status: 403,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store'
        }
      }
    );
  }

  return context.next();
}
