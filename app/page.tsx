import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-700">CareMatch RO</h1>
        <div className="space-x-4">
          <Link href="/login" className="text-blue-600">Login</Link>
          <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded">Get Started</Link>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto text-center py-20 px-4">
        <h2 className="text-5xl font-bold mb-6">Reliable Home Care for Your Parents</h2>
        <p className="text-xl text-gray-600 mb-10">
          Romania's elderly need more caregivers than the formal system can provide. 
          Connect with verified local caregivers for companionship, personal care, and support.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register?role=family" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg">
            I need care for family
          </Link>
          <Link href="/register?role=caregiver" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg">
            I'm a caregiver
          </Link>
        </div>
      </div>
    </main>
  );
}
