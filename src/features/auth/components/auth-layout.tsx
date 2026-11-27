import Image from "next/image";
import Link from "next/link";

export const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-svh bg-neutral-950 flex flex-col justify-center items-center gap-6 p-6 md:p-10 relative overflow-hidden text-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,oklch(0.6397_0.172_36.4421/0.15),transparent_70%)] pointer-events-none" />
      <div className="flex w-full max-w-sm flex-col gap-6 relative z-10">
        <Link href="/" className="flex items-center gap-2 self-center font-medium text-lg hover:opacity-80 transition-opacity">
          <Image src="/logos/logo.svg" alt="SyncEngine" width={32} height={32} />
          <span className="font-bold tracking-tight text-white">SyncEngine</span>
        </Link>
        <>{children}</>
      </div>
    </div>
  );
};