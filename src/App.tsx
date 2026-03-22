import FeatureSection from "./components/FeatureSection";
import FoodMenu from "./components/FoodMenu";
import Hero from "./components/Hero";
import Services from "./components/Services";
import SupportForm from "./components/SupportForm";
import Testimonials from "./components/TestimonialCard";

function App() {
  return (
    <main>
      <Hero
        title="Bringing Flavor to Your Doorstep"
        subtitle="At Speedy Eats, we connect hungry people with their favorite meals—fast, fresh, and hassle-free."
        ctaText="Order Now"
        ctaLink="/order"
        images={[
          "https://img.freepik.com/free-photo/group-friends-eating-restaurant_23-2148006644.jpg?semt=ais_hybrid&w=740&q=80",
          "https://elledecor.in/wp-content/uploads/2024/11/VASANTABHAVAN1.jpg",
          "https://img.freepik.com/free-photo/happy-waiter-serving-food-group-cheerful-friends-pub_637285-12525.jpg?semt=ais_hybrid&w=740&q=80",
          "https://img.freepik.com/free-photo/dinner-table-with-foods-soft-drinks-restaurant_114579-3319.jpg?semt=ais_hybrid&w=740&q=80",
        ]}
      />

      <FeatureSection
        imageSide="right"
        title="Your favorite food, just a few clicks away"
        description="Discover an array of highly-rated local dining options that cater to every craving. Indulge in delicious meals from your favorite restaurants, all while enjoying the convenience of prompt and reliable delivery right to your doorstep. Experience the joy of great food without the hassle, making every meal a delightful occasion."
        image="https://media.istockphoto.com/id/1079901206/photo/3d-render-of-luxury-restaurant-interior.jpg?s=612x612&w=0&k=20&c=kKj5Uw0ZpuWKX8ZX6eXuKGc1sP86fMjIbZJFbWl9-ZM="
        categories={['Burgers', 'Steaks', 'Pizza']}
        stats={[
          { label: 'Satisfied Customer', value: '5K+' },
          { label: 'Best Restaurants', value: '15+' },
          { label: 'Food Delivered', value: '10K+' },
        ]}
      />

      <Services />

      <FoodMenu />

      <Testimonials />

      <SupportForm />
    </main>
  );
}

export default App;
