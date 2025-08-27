import React from "react";
import { Link } from "react-router";
import CardContainerStack from "../components/Stack/CardContainerStack";
import ProjectsSection from "../components/Proyects/ProjectsSection";

export default function Home() {
  return (
    <>
      <section className="w-full flex flex-col gap-10 mt-20 px-4 sm:px-8 md:px-16 lg:px-32 items-center">
        <div className="flex flex-col items-center gap-5 ">
          <div className="flex flex-wrap justify-center gap-4 items-center font-bold text-3xl sm:text-4xl md:text-5xl text-center">
            <img src="/imagensobremi/Saludi.png" alt="" className="h-10" />
            <h2 className="text-white ">Hola,soy Marco </h2>
          </div>
          <h3 className="text-[#2CB67D] font-bold text-3xl">
            {"<>"}Desarrollador Web{"</>"}
          </h3>
          <img src="/imagensobremi/pantalla.png" alt="" />
          <p className="text-white font-semibold text-xl">
            Desarrollador FullStack, apasionado por el Front End{" "}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/proyectos"
              className="text-base sm:text-lg md:text-xl flex items-center bg-slate-900 p-3 sm:p-4 rounded-2xl font-bold text-white hover:bg-slate-800 transform ease-in-out duration-300 hover:scale-95"
            >
              Descargar CV
            </Link>
            <Link
              to="/proyectos"
              className="text-base sm:text-lg md:text-xl flex items-center bg-slate-900 p-3 sm:p-4 rounded-2xl font-bold text-white hover:bg-slate-800 transform ease-in-out duration-300 hover:scale-95"
            >
              Contactame
            </Link>
          </div>
        </div>
        <div className="w-full px-4 sm:px-8 flex justify-around sm:justify-between">
          <div className="flex flex-col gap-2 items-center">
            <p className="text-6xl text-white">|</p>
            <p className="text-6xl text-white">|</p>
            <p className="text-6xl text-white">V</p>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <p className="text-6xl text-white">|</p>
            <p className="text-6xl text-white">|</p>
            <p className="text-6xl text-white">V</p>
          </div>
        </div>
      </section>
      <section className="w-full flex flex-col items-center gap-5">
        <div className="flex flex-col items-center justify-center">
          <p className="text-white text-xl">Quien soy</p>
          <h1 className="text-white text-4xl">Sobre mí</h1>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 px-4 sm:px-8">
          <img
            src="/TRAJE_MARCO2.jpg"
            alt=""
            className="md:w-85 h-80 rounded-full "
          />
          <div className="flex flex-col gap-5">
            <p className="max-w-md text-white text-sm sm:text-base leading-relaxed text-center lg:text-left">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Architecto quod beatae nostrum rem blanditiis in enim molestiae
            </p>
            <p className="max-w-md text-white text-sm sm:text-base leading-relaxed text-center lg:text-left">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nemo
              neque voluptatem facere delectus atque officia nesciunt natus
              minus labore fuga excepturi possimus ullam eveniet odit aliquam
              tempora eligendi, esse sequi!
            </p>
            <p className="max-w-md text-white text-sm sm:text-base leading-relaxed text-center lg:text-left">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat
              iusto tenetur eum sint obcaecati, quia numquam quos aperiam.
              Repellendus minus odit blanditiis voluptatibus id fugiat
              accusantium molestias quo fuga temporaa.
            </p>
          </div>
        </div>
        <div className="w-auto mt-100 px-30 ">
          <ProjectsSection />
        </div>

        <div className="w-auto mt-100 px-30 ">
          <CardContainerStack />
        </div>
      </section>
    </>
  );
}
