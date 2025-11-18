import Navbar from '@/components/Navbar';

export function HomeLoadingState() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
          <div className="text-gray-600 text-lg font-light">Loading...</div>
        </div>
      </div>
    </div>
  );
}
