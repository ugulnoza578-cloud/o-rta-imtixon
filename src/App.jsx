import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <div className="flex h-screen bg-gray-100">

     
      
        

        <nav className="">
            <div className="chap w-[270px] h-[220vh] bg-[#212529] text-[#fff]">

    <div className='rasm flex items-center p-[15px]'>
      <img className='w-[33px] h-[33px]' src="https://adminlte.io/themes/v3/dist/img/AdminLTELogo.png" alt="" />
      <h1 className='text-[#c2c7d0] hover:text-[#fff] ml-[10px]'>AdminLte 3</h1>
      </div>

      <div className='rasm1 p-[15px] flex items-center '>
      <img className='w-[34px] h-[34px] rounded-full ' src="https://adminlte.io/themes/v3/dist/img/user2-160x160.jpg" alt="" />
      <h1 className='ml-[10px] text-[#c2c7d0] hover:text-[#fff]'>Alexandr Pierce</h1>
    </div>
    
    <div className='qidiruv flex items-center p-[10px]'>
    <input type="text" placeholder='Search' className='rounded-[5px] w-[190px] h-[40px] bg-[#c2c7d0] bor0der-[1px] border-[#262626] rounded-1-[20px] px-[19px] text-[black] p[3px]' />
    <div className="w-[50px] h-[40px] bg-[#c2c7d0] rounded-r-[10px] flex items-center justify-center">
        <i class="fa-solid fa-magnifying-glass text-[#fff]"></i>
      </div>
    </div>

    <div className='kok w-[200px] h-[44px] bg-[#007bff] p-[8px] rounded-[5px] flex items-center m-[4px]'>
      <i className="fa-solid fa-gauge-high text-[#fff] w-[19px] h-[17px]"></i>
    <h1  className='ml-[10px]'>Dashboard</h1>
    <i class="fa-solid fa-chevron-down ml-[60px]  "></i>
    </div>

    <div className='oq w-[200px] h-[44px] bg-[#fff] p-[10px] rounded-[5px]  m-[4px] rounded-[5px] flex items-center'>
       <i class="fa-regular fa-circle text-[black]"></i>
    <h1 className='ml-[25px] text-[black]'>Dashboard v1</h1>
   
    </div>
 <div className="hover text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px]">
  <i class="fa-regular fa-circle "></i>
  <h1 className='ml-[25px]'>Dashboard v2</h1>
 </div>

  <div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle "></i>
  <h1 className='ml-[25px]'>Dashboard v3</h1>
 </div>
 
   <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-solid fa-globe"></i>
  <h1 className='ml-[25px]'>Widgets</h1>
 </div>

   <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-file-lines"></i>
  <h1 className='ml-[25px]'>Layout options</h1>
  <i class="fa-solid fa-chevron-left ml-[30px]"></i>
 </div>

   <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-solid fa-palette"></i>
  <h1 className='ml-[25px]'>Chart</h1>
  <i class="fa-solid fa-chevron-left ml-[95px]"></i>
 </div>

 <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
 <i class="fa-solid fa-tree"></i>
  <h1 className='ml-[25px]'>Ul elements</h1>
  <i class="fa-solid fa-chevron-left ml-[50px]"></i>
 </div>

 <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
 <i class="fa-solid fa-pen"></i>
  <h1 className='ml-[25px]'>Forms</h1>
  <i class="fa-solid fa-chevron-left ml-[90px]"></i>
 </div>

  <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
    <i class="fa-regular fa-calendar"></i>
  <h1 className='ml-[25px]'>Tables</h1>
  <i class="fa-solid fa-chevron-left ml-[90px]"></i>
 </div>

 <div className="yozuvcha">
  <h1 className='ml-[20px]'>Examples</h1>
 </div>

      <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
    <i class="fa-regular fa-calendar"></i>
  <h1 className='ml-[25px]'>Calendar</h1>
  
 </div>

      <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
    <i class="fa-solid fa-image"></i>
  <h1 className='ml-[25px]'>Gallareya</h1>
  
 </div>

      <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
    <i class="fa-solid fa-image"></i>
  <h1 className='ml-[25px]'>Kanban board</h1>
  
 </div>

      <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
    <i class="fa-solid fa-envelope"></i>
  <h1 className='ml-[25px]'>Mailbox</h1>
  
 </div>

   <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
   <i class="fa-solid fa-book"></i>
  <h1 className='ml-[25px]'>Pages</h1>
  
 </div>

<div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
   <i class="fa-solid fa-plus"></i>
  <h1 className='ml-[25px]'>Extras</h1>
  
 </div>

 <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
   <i class="fa-solid fa-magnifying-glass"></i>
  <h1 className='ml-[25px]'>Search</h1>
  
 </div>

<div className="yozuvcha">
  <h1 className='ml-[20px]'>MISCELLANEOUS</h1>
 </div>

 <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
   <i class="fa-brands fa-figma"></i>
  <h1 className='ml-[25px]'>Tabbet Iframe Plugn</h1>
  
 </div>

 <div className="hover2 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
   <i class="fa-solid fa-file"></i>
  <h1 className='ml-[25px]'>Documetion</h1>
  
 </div>

<div className="yozuv">
  <h1  className='ml-[20px]'>MULTI LEVEL EXAMPLE</h1>
</div>

<div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle "></i>
  <h1 className='ml-[25px]'>Level 1</h1>
 </div>

<div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle "></i>
  <h1 className='ml-[25px]'>Level 1</h1>
  <i class="fa-solid fa-chevron-left ml-[90px]"></i>
 </div>

<div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle "></i>
  <h1 className='ml-[25px]'>Level 1</h1>
 </div>

<div className="yozuv">
  <h1  className='ml-[20px]'>Labels</h1>
</div>

<div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle text-[red]"></i>
  <h1 className='ml-[25px]'>Important</h1>
 </div>

<div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle text-[yellow]"></i>
  <h1 className='ml-[25px]'>Warning</h1>
 </div>

<div className="hover1 text-[#c2cd0] hover:bg-[#c2c7d0] flex items-center ml-[5px] rounded-[5px] l-[20px] p-[10px] m-[4px]">
  <i class="fa-regular fa-circle  text-[blue]"></i>
  <h1 className='ml-[25px]'>Informational</h1>
 </div>

  </div>
        </nav>
    

      
      <div className="flex-1 ">

        
        <header className="bg-white shadow px-6 py-3 flex items-center">
          <button
           
          >
            <i class="fa-solid fa-bars"></i>
            
          </button>

          

         <div className="yo px-3 py-1 rounded ml-[20px]">
            <h1>Home</h1>
          </div>
          
      <div className="yo  px-3 py-1 rounded ml-[20px] text-[#c2cd0] hover:text-[#111]">
            <h1>Contact</h1>
          </div>
          
        <div className="s  ml-[800px]">
          <i className="fa-solid fa-search ml-[15px]"></i>
        </div>

          <div className="n">
            <i class="fa-solid fa-comment text-[20px] ml-[15px]"></i>
          </div>

          <div className="o">
            <i class="fa-solid fa-bell text-[20px] ml-[15px]"></i>
          </div>

        <div className="i  text-[20px] ml-[15px]">
          <i class="fa-solid fa-code"></i>
        </div>

<div className="c">
  
  <i class="fa-solid fa-globe text-[20px]"></i>
</div>

        </header>
        <div className="flex items-center">
<h1  className="text-[30px] ml-[20px]">Dashboard</h1>
<h1 className="ml-[950px] text-[blue] hover:text-[#007bff]">Home / </h1>
<h1>Dashboard</h1>
        </div>
        <main className="p-6 grid grid-cols-4 gap-6 mt-[px] ">

        

          <div className="bg-[#007bff] p-4 rounded shadow w-[298px] h-[122px] ">
            <p className="text-2xl font-bold">150</p>
            <h3 className="text-gray-500">New ozeres</h3>
              <div className="more w-[280px] h-[30px] bg-[blue] mr-[30px] mt-[20px] rounded-[5px] flex items-center hover:bg-[#007bff]">
              <h1 className="ml-[100px]">More info</h1>
          <i class="fa-solid fa-circle-right mt-[8px] ml-[5px]"></i>
            </div>
          </div>

          <div className="bg-[#28a745] p-4 rounded shadow w-[298px] h-[122px]">
            <p className="text-2xl font-bold">53%</p>
            <h3 className="text-gray-500">Bounce Rate</h3>
              <div className="more w-[280px] h-[30px] bg-[green] mr-[30px] mt-[20px] rounded-[5px] flex items-center hover:bg-[#28a745]">
              <h1 className="ml-[100px]">More info</h1>
          <i class="fa-solid fa-circle-right mt-[8px] ml-[5px]"></i>
            </div>
          </div>

          <div className="bg-[#ffc107] p-4 rounded shadow w-[298px] h-[122px]">
            <p className="text-2xl font-bold">44</p>
            <h3 className="text-gray-500">User Registrations</h3>
              <div className="more w-[280px] h-[30px] bg-[yellow] mr-[30px] mt-[20px] rounded-[5px] flex items-center hover:bg-[#ffc107]">
              <h1 className="ml-[100px]">More info</h1>
          <i class="fa-solid fa-circle-right mt-[8px] ml-[5px]"></i>
            </div>
          </div>

          <div className="bg-[#dc3545] p-4 rounded shadow w-[298px] h-[122px]">
            <p className="text-2xl font-bold">65</p>
            <h3 className="text-gray-500">Unique Visitors</h3>
            <div className="more w-[280px] h-[30px] bg-[red] mr-[30px] mt-[20px] rounded-[5px] flex items-center hover:bg-[#dc3545]">
              <h1 className="ml-[100px]">More info</h1>
          <i class="fa-solid fa-circle-right mt-[8px] ml-[5px]"></i>
            </div>
          </div>
 <div className="rasm">
      <img  className='' src="/public/rasm.png" alt="" />
      
      <img className='mt-[15px] mr-[400px]' src="/public/image.png" alt="" />
      
     </div>
     <div className="rasm1">
      <img className='ml-[420px] w-[507px] ' src="/public/harita.png" alt="" />
      <img className='ml-[420px] mt-[15px]' src="/public/harita.png" alt="" />
    <img className='ml-[420px] mt-[15px]' src="/public/calendar.png" alt="" />
     </div>
     
        </main>
      </div>
 
    </div>
   
    </>
  )
}

export default App
