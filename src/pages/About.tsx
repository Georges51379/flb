const About = () => {
  return (
    <div className="min-h-screen pt-32 px-4 pb-20">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold mb-8 text-center gradient-text animate-fade-in">
          About FLB
        </h1>
        <div className="prose prose-lg dark:prose-invert mx-auto">
          <p className="text-xl text-muted-foreground text-center mb-12">
            The Lebanese Basketball Federation is committed to excellence, development, and the
            promotion of basketball across Lebanon.
          </p>
          
          <div className="bg-card p-8 rounded-lg shadow-lg mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              To develop, promote, and govern basketball in Lebanon at all levels, fostering
              talent, building character, and representing our nation with pride on the
              international stage.
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-muted-foreground">
              To establish Lebanon as a leading basketball nation in the region and beyond,
              creating opportunities for athletes to excel and inspiring future generations
              through the power of sport.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
