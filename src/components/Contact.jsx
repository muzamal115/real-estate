
import React from 'react'
import { toast } from 'react-toastify';
import { motion } from "motion/react"

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "29bf6f37-011c-4181-9df0-e86df6417d8b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      
      toast.success('Form Submitted Successfully')
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      
      setResult("");
    }
  };
  return (
    <motion.div
    initial={{opacity:0,x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true}}
     className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden    ' id='Contact'>
         <h1 className=' text-center text-2xl  font-bold sm:text-4xl mb-2  
       '>Contact <span className='underline decoration-1 underline-offset-4 font-light'>With Us</span></h1>
        <p className='mx-auto mb-12 text-center max-w-72 text-gray-500 '>
            Ready to Make a Move? Let’s Build Your Future Together</p>
            <form className='max-w-2xl mx-auto ' onSubmit={onSubmit} action="">
                <div className=' flex  flex-wrap  '>
                    <div className='w-full md:w-1/2 text-left'>
                        Your Name
                        <input className='w-full border border-gray-300 rounded px-4 py-3 mt-2' type="text"
                        name='name' placeholder='Your Name' required />
                    </div>

                     <div className='w-full md:w-1/2 text-left md:pl-4 '>
                        Your Email
                        <input className='w-full border border-gray-300 rounded px-4 py-3 mt-2' type="email"
                        name='email' placeholder='Your Email' required />
                    </div>
                </div>
                <div className='text-left my-6 '>
                    Message
                    <textarea className='w-full rounded border border-gray-300 px-4 mt-2 py-3 h-48 resize-none' name="text" 
                    placeholder='Message' required >

                    </textarea>
                   
                </div>
                 <button className='bg-blue-600 text-white rounded py-2 px-12 mb-10 cursor-pointer '>
                  {result?result:"Send Message"}
                 </button>
            </form>

    </motion.div>
  )
}

export default Contact