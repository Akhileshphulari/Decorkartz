import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const Lighting = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Lighting</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Illuminate your space with our curated lighting collection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Pendant Lights"
            image="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=400&fit=crop"
            link="/lighting"
          />
          <CategoryCard
            title="Table Lamps"
            image="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=400&fit=crop"
            link="/lighting"
          />
          <CategoryCard
            title="Floor Lamps"
            image="https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&h=400&fit=crop"
            link="/lighting"
          />
          <CategoryCard
            title="Chandeliers"
            image="https://images.unsplash.com/photo-1534237886190-ced735ca4b73?w=600&h=400&fit=crop"
            link="/lighting"
          />
          <CategoryCard
            title="Wall Sconces"
            image="https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&h=400&fit=crop"
            link="/lighting"
          />
          <CategoryCard
            title="Decorative Candles"
            image="https://images.unsplash.com/photo-1602874801006-91153e6e5e5d?w=600&h=400&fit=crop"
            link="/lighting"
          />
        </div>
      </main>
    </div>
  );
};

export default Lighting;
