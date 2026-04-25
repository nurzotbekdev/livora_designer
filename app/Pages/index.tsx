import About from './About/page';
import Contact from './Contact/page';
import Faqs from './Faqs/page';
import Gallerys from './Gallerys/page';
import Hero from './Hero/page';
import MarqueeSider1 from './MarqueeSlider1/page';
import Expertise from './OurExpertise/page';
import Testimonial from './Testimonial/page';
import WorkBanner from './WorkerBanner/page';

function Index() {
  return (
    <>
      <Hero />
      <MarqueeSider1 />
      <About />
      <WorkBanner />
      <Expertise />
      <Testimonial />
      <Faqs />
      <Contact />
      <Gallerys />
    </>
  );
}

export default Index;
