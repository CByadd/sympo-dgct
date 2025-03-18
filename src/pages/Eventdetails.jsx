import React,{ useEffect } from "react";
import { useParams } from "react-router-dom";
import symposiumData from "./../data/data.js";
import './../styles/EventDetail.css';
import { TiStarburst } from "react-icons/ti";
import { motion } from "framer-motion";


const pageVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.4 } }
};


const EventDetail = () => {
  const { id } = useParams();
  const event = symposiumData.find((e) => e.id === parseInt(id));
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); 
  if (!event) {
    return <h2>Event not found!</h2>;
  }

  return (
    <motion.div className="page"  variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit">
      <div className="highlights-box">
        <div className="img-container">
          <img className="image" src={event.img} alt="img" />
        </div>
        <div className="title-box">
         <div className="titlecon">
         <h1 className="title">{event.title}</h1>
         <p className="des">{event.description}</p>
         </div>
        </div>
      </div>
      <div className="content-box">
       <div className="contect-holder">
       <p className="content">{event.breif}</p>
       <ul className="pointcon">
       <h1>Rules</h1>
      {event.point.map((item, index) => (
        <li key={index}> <TiStarburst />{item}</li>
      ))}
    </ul>
    <span className="contact">
   
      <h1>Event Co Ordinators</h1>
      <p>{event.s1}</p>
      <p>{event.s2}</p>
      <h1>Contact</h1>
      <p>{event.contact}</p>
    </span>
       </div>
      </div>
    </motion.div>
  );
};

export default EventDetail;
