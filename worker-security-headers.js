// أضف هذا إلى Cloudflare Worker الذي يقدّم التطبيق: لفّ كل Response بهذه الدالة قبل إرجاعه.
// ابدأ بـ Report-Only لمدة أسبوع وراقب الأخطاء في Console، ثم بدّل الاسم إلى Content-Security-Policy.
// ملاحظة: 'unsafe-inline' و'unsafe-eval' مطلوبان حالياً بسبب Tailwind CDN والسكربتات المضمّنة.
// بعد استبدال Tailwind بـ CSS ثابت ونقل السكربتات لملفات خارجية يمكن حذفهما.
export function withSecurityHeaders(res) {
  const r = new Response(res.body, res);
  r.headers.set('Content-Security-Policy-Report-Only', [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://www.gstatic.com https://cdnjs.cloudflare.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
    "font-src https://fonts.gstatic.com https://cdnjs.cloudflare.com",
    "img-src 'self' data: blob:",
    "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://www.gstatic.com",
    "worker-src 'self'", "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'"
  ].join('; '));
  r.headers.set('X-Content-Type-Options', 'nosniff');
  r.headers.set('Referrer-Policy', 'no-referrer');
  r.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  r.headers.set('Strict-Transport-Security', 'max-age=31536000');
  return r;
}
