import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const NewArrivals = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">New Arrivals</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our latest collection of elegant home decor pieces
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Modern Chess Sets"
            image="https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Decorative Vases"
            image="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Artisan Tableware"
            image="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=400&fit=crop"
            link="/kitchen"
          />
          <CategoryCard
            title="Sculptural Candleholders"
            image="https://images.unsplash.com/photo-1602874801006-91153e6e5e5d?w=600&h=400&fit=crop"
            link="/decor"
          />
          <CategoryCard
            title="Elegant Lighting"
            image="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=400&fit=crop"
            link="/lighting"
          />
          <CategoryCard
            title="Statement Pieces"
            image="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=400&fit=crop"
            link="/decor"
          />
        </div>
      </main>
    </div>
  );
};

export default NewArrivals;
