import { Handbag, Search, User } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext, ShopContext } from "../ContextApi/ContextApi.jsx";

const Navbar = () => {
  const { Login } = useContext(AuthContext);
  // UseState for Unserline
  const [btn, setBtn] = useState("HOME");
  // Use context

  const {count} = useContext(ShopContext)

  
  //Array of Sections
  let section = ["Home", "Collection", "About", "Contact", "Admin"];
  
  console.log(Login);
  
  return (
    //HTMl start
    <div className="flex justify-between py-8 px-20 mb-10">
      <div className="text-4xl font-medium">
        <Link to={'/'}>
          <h1>ShopX</h1>
        </Link>

      </div>
      <div className="flex gap-7 m-auto text-[#414141] text-sm font-medium">
        {/* //Map funtion for display the section */}
        {section.map((v, i) => {
          return (
            <Link to={v == 'Home' ? '/' : `${v}`}>
              <p
                onClick={() => setBtn(v)}
                className={btn === v ? `underline` : `no-underline`}
              >
                {v}
              </p>
            </Link>
          );
        })}
      </div>
      <div className="flex gap-5">
        <Search />
        {/* Group the 2 divs if user is login it will use hover */}
        <div className={Login.success == false ? ` ` : 'group'}>
          {/* Disable button it user is login  */}
          <Link to={'/signup'} onClick={(e) => {
            if(Login.succes == "done"){
              e.preventDefault()
            }
          }}>
          <User/>
          </Link>
          {/* DropDown menu  */}
          <div className='hidden group-hover:block absolute right-40 top-18 bg-white text-gray-500 font-medium border border-white w-30 p-4'>
            <h2 className='mb-3'>
              My profile
            </h2>
            <h2 className='mb-3'>
              Orders
            </h2>
            <h2>
              Logout
            </h2>
          </div>

        </div>

        <Link to={'/cart'}>
          <Handbag/>
          <span className="bg-black text-white absolute top-10 rounded-full w-3 h-5 flex items-center justify-center">{count()}</span>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
