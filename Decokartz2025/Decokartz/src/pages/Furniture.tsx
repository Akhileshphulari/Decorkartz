import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const Furniture = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Furniture</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Timeless furniture pieces that blend form and function
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Accent Chairs"
            image="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=400&fit=crop"
            link="/furniture"
          />
          <CategoryCard
            title="Side Tables"
            image="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop"
            link="/furniture"
          />
          <CategoryCard
            title="Shelving Units"
            image="https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=400&fit=crop"
            link="/furniture"
          />
          <CategoryCard
            title="Coffee Tables"
            image="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop"
            link="/furniture"
          />
          <CategoryCard
            title="Storage Units"
            image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
            link="/furniture"
          />
          <CategoryCard
            title="Benches & Stools"
            image="https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=400&fit=crop"
            link="/furniture"
          />
        </div>
      </main>
    </div>
  );
};

export default Furniture;
