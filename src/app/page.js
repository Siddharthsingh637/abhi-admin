import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white px-4">
      <h1 className="text-xl font-semibold text-gray-900">Public Site</h1>
      <Link
        href="/admin/login"
        className="admin-button px-4 py-2 border border-gray-900 bg-gray-900 text-white text-sm"
      >
        Admin Login
      </Link>
    </div>
  );
}
