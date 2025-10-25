import Book from "./Book"
import './style.css'
import { items } from "../utils/mockdata.js"
import { useState } from "react"
import { Link } from "react-router-dom";
export default function Booklist(){
     const [searchtext,setsearchtext]=useState("");
      const [initial,setfinal]=useState(items);
      function handle(){
          const initial=items.filter((items)=>items.title.toLowerCase().includes(searchtext.toLowerCase()));
          setfinal(initial);
      }
    return(
        <>
        <div className="search">
        <h1>Book Search</h1>
        <div className="search-click">
          <input type="text" className="search_input" onChange={(e)=>setsearchtext(e.target.value)}></input>
          <button onClick={handle}>Search</button>
        </div>
      </div>
        <div className="book_list">
        {
        initial.map((item)=><Link to={`/book/${item.id}`}><Book key={item.id} detail={item}></Book></Link>)
        }
        </div>
         </>
    );
}