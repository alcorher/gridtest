import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="grid grid-cols-3 gap-4 p-4 h-screen">
        <div className=" bg-white justify-center flex items-center text-black col-span-2">1</div>
        <div className=" bg-red-50 justify-center flex items-center text-black">2</div>
        <div className=" bg-red-100 justify-center flex items-center text-black">3</div>
        <div className=" bg-red-200 justify-center flex items-center text-black">4</div>
        <div className=" bg-red-300 justify-center flex items-center text-black">5</div>
        <div className=" bg-red-400 justify-center flex items-center text-black">6</div>
        <div className=" bg-red-500 justify-center flex items-center text-black"><button type="button" className="text-2xl text-blue-900 text-shadow-2xl bg-blue-100 border-4 border-blue-900 p-3 rounded-2xl hover:bg-blue-200 hover:border-blue-900 hover:scale-105 duration-300">Reiniciar diseño</button></div>
        <div className=" bg-red-600 justify-center flex items-center text-white">8</div>
        <div className=" bg-red-700 justify-center flex items-center text-white">9</div>
        <div className=" bg-red-800 justify-center flex items-center text-white">10</div>
        <div className=" bg-red-900 justify-center flex items-center text-white">11</div>
        <div className=" bg-red-950 justify-center flex items-center text-white row-span-2">12</div>
      </div>
    </main>
  );
}
