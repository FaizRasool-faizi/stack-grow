import Hero from "@/components/home/Hero";
// import About from "@/components/home/About";
import CoursesGrid from "@/components/home/CoursesGrid";
import LearningOutcome from "@/components/home/LearningOutcome";
import Instructor from "@/components/home/Instructor";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* pt-32 ya mt-32 use karein (kyunke mt-30 default nahi hoti).
          Padding Top (pt) behtar hai taake background colors collapse na karein.
      */}
      <div className="pt-24 md:pt-32">
        <Hero />
      </div>
      
      <CoursesGrid />
      <LearningOutcome />
      <Instructor />
    </main>
  );
}