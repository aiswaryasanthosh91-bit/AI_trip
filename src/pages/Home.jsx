import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
import FeatureCard from "../components/FeatureCard";
import TestimonialCard from "../components/TestimonialCard";
import Footer from "../components/Footer";

import "../styles/Home.css";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      {/* Popular Destinations */}
     <section className="destinations">

<div className="bg-circle circle1"></div>
<div className="bg-circle circle2"></div>
<div className="bg-circle circle3"></div>

<h2>Popular Destinations</h2>

<div className="destination-container">

<DestinationCard
place="Goa"
country="India"
image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
/>

<DestinationCard
place="Manali"
country="Himachal Pradesh"
image="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600"
/>

<DestinationCard
place="Kerala"
country="God's Own Country"
image="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600"
/>

</div>

</section>


<section className="features">

<div className="bg-circle circle4"></div>
<div className="bg-circle circle5"></div>
<div className="bg-circle circle6"></div>

<h2>Why Choose AI Trip Planner?</h2>

<div className="feature-container">

<FeatureCard
icon="🤖"
title="AI Itinerary"
description="Generate personalized travel plans in seconds."
/>

<FeatureCard
icon="💰"
title="Budget Planner"
description="Estimate travel costs and stay within your budget."
/>

<FeatureCard
icon="🏨"
title="Hotel Suggestions"
description="Find the best hotels based on your preferences."
/>

</div>

</section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Travelers Say</h2>

        <div className="testimonial-container">
          <TestimonialCard
            name="Rahul"
            review="The AI created a perfect itinerary for my Kerala trip."
          />

          <TestimonialCard
            name="Anjali"
            review="Planning my vacation became so easy and stress-free."
          />

          <TestimonialCard
            name="David"
            review="The budget planner helped me save a lot of money."
          />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;