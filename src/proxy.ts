import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

  // Check using cookies
  const cookieName = request.cookies.get('access_token_key');
  // const { pathname } = request.nextUrl

  console.log(`>>> Welcome to proxy <<<`);
  console.log(`>> Cookie Value: `, cookieName?.value);
  
  if(!cookieName?.value && request.nextUrl.pathname.startsWith('/dashboard')){
    return NextResponse.redirect(new URL('/login',request.url))
  }

  return NextResponse.next()  
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/dashboard/:path*', '/product/:path*'], // Protected route by proxy
}