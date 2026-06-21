import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from 'react'
import { protectRoute } from '../api/authApi'
import Sidebar from "../Components/Sidebar";
import AddItems from "../Components/AddItems";
import ListItemsPage from "./ListItemsPage";

const PAGES = {
  add: <AddItems />,
  list: <ListItemsPage />,
};

function AdminPage() {
  const [activeNav, setActiveNav] = useState("");


  const navigate = useNavigate()


  // Fetch api of protect route 
  useEffect(() => {
    const check = async () => {
      const { data } = await protectRoute()

      //   if the token is not present or it's not valid it will  navigate to login page 
      if (data.success == false) {
        navigate('/Signup')
      }
    }
    check()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <div className="flex flex-1">
        <Sidebar active={activeNav} setActive={setActiveNav} />
        <main className="flex-1 p-8 max-w-4xl">
          {PAGES[activeNav]}
        </main>
      </div>
    </div>
  );
}

export default AdminPage