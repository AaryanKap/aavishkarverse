import React from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';

const Hero = () => {
  return (
    <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          
          
          <h1 className="text-5xl font-extrabold">
           <span className="text-orange-500">Aavishkar</span>
           <span className="text-blue-600">Verse</span>
          </h1>

          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Empowering education through STEM labs, driving business growth with expert consultancy, 
            and pioneering the future with cutting-edge drone technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
           {/* Explore Our Services Button */}
           <HashLink
            smooth
            to="/#services"
            className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/40 transition">
            <span>Explore Our Services</span>
           </HashLink>


          {/* Gallery Button */}
           <Link to="/gallery">
            <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg">
             <span>View Gallery</span>
            </button>
           </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;