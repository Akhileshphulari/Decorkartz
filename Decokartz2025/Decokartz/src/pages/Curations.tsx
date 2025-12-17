import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const Curations = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Curations</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thoughtfully curated collections for every style and occasion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Modern Minimalist"
            image="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop"
            link="/curations"
          />
          <CategoryCard
            title="Bohemian Rhapsody"
            image="https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&h=400&fit=crop"
            link="/curations"
          />
          <CategoryCard
            title="Classic Elegance"
            image="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop"
            link="/curations"
          />
          <CategoryCard
            title="Coastal Living"
            image="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&h=400&fit=crop"
            link="/curations"
          />
          <CategoryCard
            title="Industrial Chic"
            image="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop"
            link="/curations"
          />
          <CategoryCard
            title="Scandinavian Style"
            image="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop"
            link="/curations"
          />
        </div>
      </main>
    </div>
  );
};

export default Curations;
