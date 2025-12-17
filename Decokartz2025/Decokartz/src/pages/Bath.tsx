import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const Bath = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Bath Decor</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create a spa-like sanctuary with our bath accessories
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Bath Accessories"
            image="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop"
            link="/bath"
          />
          <CategoryCard
            title="Towel Sets"
            image="https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=600&h=400&fit=crop"
            link="/bath"
          />
          <CategoryCard
            title="Storage Solutions"
            image="https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=400&fit=crop"
            link="/bath"
          />
          <CategoryCard
            title="Soap Dispensers"
            image="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=400&fit=crop"
            link="/bath"
          />
          <CategoryCard
            title="Bath Mats"
            image="https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&h=400&fit=crop"
            link="/bath"
          />
          <CategoryCard
            title="Vanity Organizers"
            image="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=600&h=400&fit=crop"
            link="/bath"
          />
        </div>
      </main>
    </div>
  );
};

export default Bath;
