import { Link } from "react-router-dom";

function HomePage() {
  return (
  <section className="bg-red-500 flex justify-center items-center">
    <header className="bg-zinc-800 p-10">
      <h1 className="text-5xl py-2 font-bold"> Clinic Web App – Task Management System </h1>
      <p className="text-md text-slate-400">
        Clinic Web App is a task management system designed for clinics and medical teams.
Doctors and medical staff can create, assign, and manage tasks related to patient care, appointments, and daily responsibilities.
This application helps teams stay organized, collaborate efficiently, and clearly track who is responsible for each task.
      </p>

      <Link
        className="bg-zinc-500 text-white px-4 py-2 rounded-md mt-4 inline-block"
        to="/register"
      >
        Get Started
      </Link>
    </header>
  </section>
  );
}

export default HomePage;
