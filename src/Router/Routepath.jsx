import {Routes, Route} from "react-router-dom"
import Home from "../Pages/Home"
import Login from "../Component/Login"
import Signup from "../Component/Signup"
import SearchTrain from "../Component/SearchTrain"
import PNRStatus from "../Component/PNR_status"
import BookingTicketSearch from "../Component/BookingTicket"
export default function Routepath(){
    return (<div>
        <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
            <Route path="/search_trains" element={<SearchTrain/>}></Route>
            <Route path="/pnr_status" element={<PNRStatus/>}></Route>
            <Route path="/book_ticket" element={<BookingTicketSearch/>}></Route>
        </Routes>
    </div>)
}