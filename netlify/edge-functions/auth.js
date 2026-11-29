// Protege todo el sitio con una contraseña (Basic Auth).
// La contraseña se guarda en la variable de entorno SITE_PASSWORD.
export default async (request, context) => {
  const pass = Netlify.env.get("SITE_PASSWORD");
  if (!pass) return new Response("Falta configurar SITE_PASSWORD", { status: 500 });
  const h = request.headers.get("authorization") || "";
  let given = "";
  if (h.startsWith("Basic ")) {
    try { given = atob(h.slice(6)).split(":").slice(1).join(":"); } catch (_) {}
  }
  if (given === pass) return context.next();
  return new Response("Acceso restringido", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Conversor CSV a AT", charset="UTF-8"' },
  });
};
