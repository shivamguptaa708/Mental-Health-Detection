
import React from "react";

const packages = [
{
name: 'Bronze Package',
price: '$99',
description: 'Ideal for individuals or small businesses looking to get started with mental wellness.',

features: [
 'Access to basic wellness resources',
 'Weekly mental wellness tips',
 'Community support group access',
],
},

{
name: 'Silver Package',
price: '$199',
description: 'Ideal for individuals or small businesses looking to get started with mental wellness.',

features: [
 'Access to basic wellness resources',
 'Weekly mental wellness tips',
 'Community support group access',
],
},

{
name: 'Gold Package',
price: '$199',
description: 'Ideal for individuals or small businesses looking to get started with mental wellness.',

features: [
 'Access to basic wellness resources',
 'Weekly mental wellness tips',
 'Community support group access',
],
},

]



const Pricing = () => {
    return (
     <div id="pricing" className="bg-[#f7f8fc] pt-32">Pricing
      <div className="container mx-auto px-8">
       <div className='text-center mb-12'>
         <h2 className='text-4x1 font-bold font-syne mb-3'>Perfect for Small & Large Brands</h2>
          <p className='text-1g mb-12 md:w-2/3 mx-auto'>Lorem ipsum dolor sit amet consectetur
           adipisicing elit. Sint vel laborum dignissimos animi qui ab? Culpa cupiditate dignissimos sequi aliquam provident suscipit!</p>
      </div> 

      {/* packages  */}
     <div className='flex flex-col md:w-5/6 mx-auto md:flex-row gap-8'>
       {
         packages.map((pkg, index) => (
          <div key={index} className="bg-white rounded-lg p-6 flex-1 showdow-lg">
            <h3 className='text-2x1 font-semibold mb-4'>{pkg.name}</h3>
            <hr className='w-24 border text-green-900 border-green-900'/>
            <p className='text-3x1 font-bald mb-4'>{pkg.price} <span className='text-lg
            font-normal'>/mo</span></p>
        </div>
        ))
       }  
     </div>


     </div>
    </div>
 

    )
}

export default Pricing