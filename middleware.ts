import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['fr', 'en', 'ar'],
  defaultLocale: 'fr',
  // The pages already declare their hreflang links in the HTML.
  alternateLinks: false
});

export const config = {
  // Skip all paths that should not be internationalized
  // Pages under a language always pass, so that their 404 is in that language
  matcher: ['/((?!api|_next|.*\\..*).*)', '/(fr|en|ar)/:path*']
};
