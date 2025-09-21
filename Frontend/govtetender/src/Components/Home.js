import Navbarss from "./Navbarss";

export default function Home() {
  return (
    <>
      <Navbarss />

      {/* Hero Section */}
      <div className="min-h-screen bg-gradient-to-r from-emerald-100 via-white to-emerald-200 
                      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center text-center px-6">
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-violet-700 dark:text-emerald-400 drop-shadow-lg">
          Welcome to Smart Tender System
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-2xl">
          A seamless platform to manage bids, connect bidders, and simplify the tendering process.
        </p>

        {/* Call-to-Action */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <a
            href="/register"
            className="px-6 py-3 bg-pink-500 text-white font-bold rounded-lg shadow-md 
                       hover:bg-violet-600 transition-transform transform hover:scale-105"
          >
            Register as Bidder
          </a>
          <a
            href="/tenders"
            className="px-6 py-3 bg-white dark:bg-gray-800 border border-pink-500 text-violet-600 
                       dark:text-emerald-400 font-bold rounded-lg shadow-md hover:bg-pink-100 
                       dark:hover:bg-gray-700 transition-transform transform hover:scale-105"
          >
            View Tenders
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-6 bg-white dark:bg-gray-900">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-emerald-50 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-emerald-700 dark:text-emerald-400">Easy Registration</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Sign up quickly and get started with just a few simple steps.
            </p>
          </div>

          <div className="bg-emerald-50 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-emerald-700 dark:text-emerald-400">Transparent Bidding</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Fair and open process where every bidder gets equal opportunity.
            </p>
          </div>

          <div className="bg-emerald-50 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-emerald-700 dark:text-emerald-400">Secure Platform</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Your data and transactions are protected with high-end security.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
