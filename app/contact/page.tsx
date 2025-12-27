import React from "react";
import "./Contact.css";

import ContactForm from "@/components/Contact/ContactForm";
import ContactFooter from "@/components/Contact/ContactFooter";




import Transition from "@/components/Project/Transition/Transition";

const page = () => {
  return (
  
      <div className="page contact">
        <ContactForm />
        <ContactFooter />
      </div>
    
  );
};

export default Transition(page);
