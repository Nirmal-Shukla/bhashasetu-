import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Define public routes
const isPublicRoute = createRouteMatcher([
  '/',           // Landing Page
  '/chat',       // Guest Chat
  '/share(.*)',  // Publicly shared chats
  '/api/chat(.*)', // Chat API
  '/sign-in(.*)', // Auth
  '/sign-up(.*)'  // Auth
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
   
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
   
    '/(api|trpc)(.*)',
  ],
};
