import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#131313]">
      <SignIn appearance={{ elements: { formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-500' } }} />
    </div>
  );
}
