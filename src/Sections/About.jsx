export default function About() {
  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative bg-black text-white overflow-hidden"
    >

      {/* Glowing Block */}
      <div className="absolute top-32 right-32 w-96 h-96 bg-cyan-500 opacity-30 blur-[150px] rounded-full"></div>

      <h1 className="text-4xl font-bold relative z-10">
        About Section
      </h1>

    </section>
  );
}
