import { UserAuthForm } from "@/components/auth/AuthForm";
import Logo from "@/components/Logo";
import { ThemeProvider } from "@/context/theme-provider";
import "@/utils/i18n";
import { LanguageProvider } from "@/context/language-provider";

function LoginPage() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="frigate-ui-theme">
      <LanguageProvider>
        <div className="size-full overflow-hidden">
          <div className="p-8">
            <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
              <div className="flex flex-col items-center space-y-3 pb-2">
                <Logo className="h-14 w-14" />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 256 64"
                  fill="none"
                  className="h-6 w-auto text-foreground"
                  aria-label="TYTO"
                >
                  <path
                    d="M30 8 H74 V20 H59 V56 H45 V20 H30 Z M78 8 H94 L103 24 L112 8 H128 L110 38 V56 H96 V38 Z M132 8 H176 V20 H161 V56 H147 V20 H132 Z"
                    fill="currentColor"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M204 7 C219 7 228 18 228 32 C228 46 219 57 204 57 C189 57 180 46 180 32 C180 18 189 7 204 7 Z M204 19 C197 19 193 24 193 32 C193 40 197 45 204 45 C211 45 215 40 215 32 C215 24 211 19 204 19 Z"
                    className="fill-[#D97706] dark:fill-[#F59E0B]"
                  />
                  <circle cx="204" cy="32" r="5" fill="#06B6D4" />
                </svg>
                <p className="text-xs tracking-wide text-muted-foreground">
                  Vigilancia inteligente continua
                </p>
              </div>
              <UserAuthForm />
            </div>
          </div>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default LoginPage;
