import React from "react";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import serviceImg1 from '../assets/service1.webp'
import About from "./About";

const Services = () =>{
    return(
        <div id="services" className='bg-[#f7f8fc]'>
        <div className="pt-28 px-4 container mx-auto">
        <div className='text-center space-y-5'>
            <h2 className='text-4xl font-bold text-gray-900'>What can we do togeather</h2>
            <p className='md:w-1/2 mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, sed quam vel vero maiores velit exercitationem, 
            eaque ipsa est quasi veritatis facere facilis ducimus illum non? Ex labore voluptatibus animi?</p>
        </div>
        
        {/* service category */}

            <div className='py-12 md:w-4/5 mx-auto'>
        <Tabs>
            <TabList className="flex flex-wrap justify-between items-center md:gap-8 gap-4 space-y-4">
            <Tab>Couple Counseling</Tab>
            <Tab>Parenting Skills</Tab>
            <Tab>Feeling Stuck</Tab>
            <Tab>Feeling Stuck</Tab>
            </TabList>

            <TabPanel className='flex flex-col md:flex gap-8 mt-8'>
            <div className='md:w-1/2 bg-white rounded-1g p-12'>
            <h3 className='text-3x1 font-semibold text-[#06a055] mb-4'>Couple Counseling</h3>
            <p className='mb-8'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
            when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <h4>Benefits</h4>
            <ul className='list-disc list-inside space-y-3'>
            <li>Understanding Relationship Dynamics</li>
            <li>Understanding Relationship Dynamics</li>
            <li>Understanding Relationship Dynamics</li>
            </ul>
            </div>
            <div className="md:w-1/2">
                <img src={serviceImg1} alt="" className="w-full h-auto rounded-2xl object-cover" />
            </div>
            </TabPanel>
            <TabPanel>

            </TabPanel>
        </Tabs>


        </div>






        </div>
        <About/>
        </div>
        
    )
}

export default Services