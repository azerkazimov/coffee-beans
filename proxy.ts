import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import createMiddleware from "next-intl/middleware";

const intlMiddleware = createMiddleware(routing);

export async function proxy(request: NextRequest) {

  const { pathname } = request.nextUrl;

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })
  const isAuth = Boolean(token);

  // remove prefix from pathname (/en/admin => /admin, /ru/login => /login)
  const localePattern = new RegExp(`^/${routing.locales.join("|")}(.*)$`, 'i');
  const pathWithoutLocale = pathname.replace(localePattern, "") || "/"

  // получать текущий локаль из pathname  или берем из routing.defaultLocale
  const currentLocale = routing.locales.find(
    (locale) => pathWithoutLocale.startsWith(`/${locale}`)
  ) || routing.defaultLocale;


  // если pathname начинается с текущего локаля, то удаляем его (currentLocale = ru | az | en)
  if (pathWithoutLocale.startsWith(`/admin`) && !isAuth) {
    return NextResponse.redirect(new URL(`${currentLocale}/auth/signin`, request.url));
  }

  if (pathWithoutLocale.startsWith(`/auth/signin`) && isAuth) {
    return NextResponse.redirect(new URL(`/admin`, request.url));
  }

  return intlMiddleware(request);

}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)", "/"],
};
