const companies = [
  "VMware", "Tesco", "TCS", "Wipro", "IBM", "Ericsson", 
  "Cognizant", "Capgemini", "Infosys", "Swiggy", "Zomato", 
  "Ola", "Cred", "Myntra"
];

const AlumniLogos = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Where Our Alumni Work
        </h2>

        <div className="relative overflow-hidden">
          {/* Scrolling animation container */}
          <div className="flex animate-scroll">
            {/* First set */}
            <div className="flex space-x-8 pr-8">
              {companies.map((company, index) => (
                <div
                  key={`${company}-1-${index}`}
                  className="flex items-center justify-center min-w-[150px] h-20 bg-card border rounded-lg px-6 hover:shadow-lg transition-shadow"
                >
                  <span className="font-bold text-lg text-muted-foreground whitespace-nowrap">
                    {company}
                  </span>
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex space-x-8 pr-8">
              {companies.map((company, index) => (
                <div
                  key={`${company}-2-${index}`}
                  className="flex items-center justify-center min-w-[150px] h-20 bg-card border rounded-lg px-6 hover:shadow-lg transition-shadow"
                >
                  <span className="font-bold text-lg text-muted-foreground whitespace-nowrap">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default AlumniLogos;
