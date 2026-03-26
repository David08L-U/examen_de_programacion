import Link from "next/link";
import { Github, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#EEF6F6] dark:bg-[#0f2320] flex items-center justify-center p-4 antialiased text-[#19322F] dark:text-gray-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D9ECC8]/30 rounded-full blur-3xl dark:bg-[#006655]/10"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#006655]/10 rounded-full blur-3xl"></div>
      </div>

      <main className="w-full max-w-md z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#006655] rounded-xl mb-6 shadow-lg text-white">
            <Building2 className="size-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#19322F] dark:text-white mb-2">Welcome to LuxeEstate</h1>
          <p className="text-sm sm:text-base text-[#19322F]/60 dark:text-gray-400">Unlock exclusive properties worldwide.</p>
        </div>

        <Card className="bg-white dark:bg-[#152e2a] rounded-2xl shadow-xl p-0 border-white/50 dark:border-[#006655]/20 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-8 sm:p-10 space-y-4">
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-3 bg-white dark:bg-[#1a3833] border-gray-100 dark:border-[#006655]/30 rounded-lg h-12 text-[#19322F] dark:text-white font-medium transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 relative overflow-hidden"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span>Continue with Google</span>
            </Button>

            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-3 bg-white dark:bg-[#1a3833] border-gray-100 dark:border-[#006655]/30 rounded-lg h-12 text-[#19322F] dark:text-white font-medium transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 relative overflow-hidden"
            >
              <Github className="w-5 h-5" />
              <span>Continue with GitHub</span>
            </Button>

            <p className="mt-8 text-center text-sm text-[#19322F]/70 dark:text-gray-400">
              Don't have an account?{" "}
              <Link className="font-semibold text-[#006655] hover:text-[#004d40] transition-colors" href="#">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <nav className="flex justify-center gap-6 text-xs text-[#19322F]/50 dark:text-gray-500">
            <Link className="hover:text-[#19322F] dark:hover:text-gray-300 transition-colors" href="#">
              Privacy Policy
            </Link>
            <Link className="hover:text-[#19322F] dark:hover:text-gray-300 transition-colors" href="#">
              Terms of Service
            </Link>
            <Link className="hover:text-[#19322F] dark:hover:text-gray-300 transition-colors" href="#">
              Help Center
            </Link>
          </nav>
        </div>
      </main>
    </div>
  );
}
