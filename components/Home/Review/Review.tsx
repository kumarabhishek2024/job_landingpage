 'use client'
import SectionHeading from '@/components/Helper/SectionHeading';
import React from 'react'
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ReviewCard from './ReviewCard';


const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 764 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};

const Review = () => {
  return (
    <div className='pt-16 pb-16'>
        <SectionHeading 
        heading='Testimonials From Customers' 
        subHeading='It is a long established fact that a reader will be distracted'
    />
     <div className='w-[80%] mx-auto mt-16'>
        <Carousel 
   responsive={responsive}
  infinite={true}
  autoPlay={true}
  autoPlaySpeed={4000}
  containerClass="carousel-container">
    
    <ReviewCard image="/images/u1.png" title="Great Quality!" username="Manisha Kumari" userRole="App Developer" />
 <ReviewCard image="/images/u2.png" title="Awesome Work!" username="Abhishek Yadav" userRole="Web Developer" />
  <ReviewCard image="/images/u3.png" title="Best Work!" username="Aliya Khan" userRole="Game Developer" />
 </Carousel>
     </div>
    </div>
  )
}

export default Review;