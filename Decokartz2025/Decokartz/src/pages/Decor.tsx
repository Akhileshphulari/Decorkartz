import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const Decor = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Decor</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated collection of decorative pieces to elevate your space
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Sculptural Objects"
            image="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Decorative Boxes"
            image="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Candle Holders"
            image="https://images.unsplash.com/photo-1602874801006-91153e6e5e5d?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Vases & Planters"
            image="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Trays & Bowls"
            image="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Figurines"
            image="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&h=400&fit=crop"
            link="/decor"
          />
        </div>
      </main>
    </div>
  );
};

export default Decor;
