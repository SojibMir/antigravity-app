import ImageSlider from "@/components/home/ImageSlider";
import FeatureCards from "@/components/home/FeatureCards";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black overflow-x-hidden">
      {/* Hero Section with Slider */}
      <section className="pt-20 pb-10 px-4">
        <ImageSlider />
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We provide the tools and infrastructure you need to build world-class applications.
          </p>
        </div>
        <FeatureCards />
      </section>

      {/* Spacer or Footer placeholder */}
      <div className="h-20" />
    </main>
  );
}