import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";

const Kitchen = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-serif text-5xl text-foreground">Kitchen & Dining</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elegant tableware and kitchen accessories for memorable meals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CategoryCard
            title="Dinnerware Sets"
            image="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=400&fit=crop"
            link="/kitchen"
          />
          <CategoryCard
            title="Glassware"
            image="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop"
            link="/kitchen"
          />
          <CategoryCard
            title="Serving Pieces"
            image="https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&h=400&fit=crop"
            link="/kitchen"
          />
          <CategoryCard
            title="Table Linens"
            image="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop"
            link="/kitchen"
          />
          <CategoryCard
            title="Cutlery Sets"
            image="https://images.unsplash.com/photo-1606851199565-e199cd6b8ad5?w=600&h=400&fit=crop"
            link="/kitchen"
          />
          <CategoryCard
            title="Tea & Coffee Sets"
            image="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop"
            link="/kitchen"
          />
        </div>
      </main>
    </div>
  );
};

export default Kitchen;
