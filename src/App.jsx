// UDAH NDAA DI PAKE, UTAMA DI MAIN KETIKA BELAJAR ROUTE

// import React from "react";
import RegisterPage from "./Pages/register"

function App() {

  return (
    <>
      <div className="flex justify-center min-h-screen items-center">
        <RegisterPage></RegisterPage>
      </div>
    </>
  )
}

export default App



// class Button extends React.Component {
//   render (){
//     return(
//        <button className="flex  bg-blue-500 px-4 py-3 text-white hover:bg-blue-400">
//             Klik
//        </button>
//     );
//   }
// }

// function ButtonBaru(){
//   return(
//     <button className="flex  bg-slate-500 px-4 py-3 text-white hover:bg-blue-400">
//             Klik Nih
//        </button>
//   )
// }

// penulisan component arrow function
// const ButtonArrowRed = (props) => {
//   const { children="Register", variant="bg-black", hover} = props
//   return(
//     <button className={`flex ${variant} rounded-md px-4 py-3 text-white ${hover}`}>
//       {children}
//     </button>
//   )
// }
