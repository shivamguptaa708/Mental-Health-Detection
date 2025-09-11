import React from "react";

import Pricing from "./Pricing";


const About = () => {
    return(
        <div>
        <div id="about" className="relative bg-cover bg-center py-12 bg-[url('/service1.webp')]">
            {/*relative -> Because any child with absolute positioning (like your overlay) will use this parent as its reference point. */}
         <div className="absolute inset-0 bg-gray-900/70 "></div> 
          {/* absolute → makes the div absolutely positioned relative to its closest parent with relative. */}
         <div className="relative container mx-auto px-4 py-20">
            <div className="text-white text-center mb-20">
                <h2 className="text-4xl font-bold font-syne mb-4">How Its works</h2>
                <p className="text-lg md:w-1/2 w-full mx-auto">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates soluta laborum, 
                    quaerat eaque beatae inventore asperiores omnis fuga similique exercitationem.</p>
            </div>
            
            <div className="flex flex-col md:w-4/5 mx-auto md:flex-row gap-8">
                <div className="relative bg-white text-center rounded-lg p-6 flex-1">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2
                    -translate-y-1/2 bg-green-900 text-white rounded-full size-14 flex items-center justify-center">1</div>
                    <h3 className="text-lg font-medium mt-8">Fill a Form</h3>
                    <p className="my-2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores, consequuntur.</p>

                </div>
                             <div className="relative bg-white text-center rounded-lg p-6 flex-1">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2
                    -translate-y-1/2 bg-green-900 text-white rounded-full size-14 flex items-center justify-center">2</div>
                    <h3 className="text-lg font-medium mt-8">Fill a Form</h3>
                    <p className="my-2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores, consequuntur.</p>

                </div>
                             <div className="relative bg-white text-center rounded-lg p-6 flex-1">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2
                    -translate-y-1/2 bg-green-900 text-white rounded-full size-14 flex items-center justify-center">3</div>
                    <h3 className="text-lg font-medium mt-8">Fill a Form</h3>
                    <p className="my-2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolores, consequuntur.</p>

                </div>
            </div>


         </div>
        </div>
        <Pricing/>
</div>
         
    )
}

export default About