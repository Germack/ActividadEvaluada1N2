import React from 'react'

export default function Empleados() {
    const equipo = [
    { nombre: "Bill Mahoney", posicion: "PRODUCT OWNER", foto: "/images/photo1.png" },
    { nombre: "Saba Cabrera", posicion: "ART DIRECTOR", foto: "/images/photo2.png" },
    { nombre: "Shae Le", posicion: "TECH LEAD", foto: "/images/photo3.png" },
    { nombre: "Skylah Lu", posicion: "UX DESIGNER", foto: "/images/photo4.png" },
    { nombre: "Griff Richards", posicion: "DEVELOPER", foto: "/images/photo5.png" },
    { nombre: "Stan John", posicion: "DEVELOPER", foto: "/images/photo6.png" },
  ];
  return (
    <div className='grid grid-cols-2 md:grid-cols-3  p-3 gap-8'>
      {equipo.map(({nombre,posicion,foto}, index)=>(
        <div className={`p-3
            ${index % 3 === 1 ? 'md:mt-16' : index % 3 === 2 ? 'md:mt-0' : 'md:mt-0'}
            ${index % 2 === 1 ? 'mt-8 md:mt-0' : ''}`}  >
            <div className='flex items-start gap-2'>
            <img
                className="object-cover p-2"
                src={foto}
            />
            <h2 className="text-lg font-semibold rotate-90 origin-left whitespace-nowrap">{posicion}</h2>
            </div>
            <h1 className='font-bold text-xl px-3'>{nombre}</h1>
        </div>
      ))}    
      </div>
  )
}

