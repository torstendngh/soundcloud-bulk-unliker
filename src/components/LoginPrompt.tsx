import Link from "next/link";

export function LoginPrompt() {
  return (
    <section className="m-auto flex flex-col items-center gap-4 p-8">
      <Link
        href="/api/auth/soundcloud"
        className="cursor-pointer bg-gray-900 px-6 py-3 text-white hover:bg-gray-800"
      >
        Login to SoundCloud
      </Link>
      <p className="text-balance text-center text-gray-500">
        You need to login to edit your likes.
      </p>
    </section>
  );
}
