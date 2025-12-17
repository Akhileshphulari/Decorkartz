import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const WallDecor = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Wall Decor</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your walls into captivating focal points
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Wall Art"
            image="https://images.unsplash.com/photo-1582561833985-2c1f85c86b31?w=600&h=400&fit=crop"
            link="/wall-decor"
          />
          <CategoryCard
            title="Mirrors"
            image="https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=400&fit=crop"
            link="/wall-decor"
          />
          <CategoryCard
            title="Wall Shelves"
            image="https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=400&fit=crop"
            link="/wall-decor"
          />
          <CategoryCard
            title="Wall Clocks"
            image="https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&h=400&fit=crop"
            link="/wall-decor"
          />
          <CategoryCard
            title="Wall Hangings"
            image="https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&h=400&fit=crop"
            link="/wall-decor"
          />
          <CategoryCard
            title="Photo Frames"
            image="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=600&h=400&fit=crop"
            link="/wall-decor"
          />
        </div>
      </main>
    </div>
  );
};

export default WallDecor;
