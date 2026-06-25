import { useState, useEffect } from 'react';
import supabase from "./supabase.js";

export default function App() {
    const [name, setName] = useState("");
    const [names, setNames] = useState([]);

    async function fetchNames() {
    const { data } = await supabase.from("names").select("*");
    setNames(data);
    }

    async function addName() {
    await supabase.from("names").insert([{ name }]);
    setName("");
    fetchNames();
    }

    useEffect(() => {
    fetchNames();
    }, []);

    return (
        <>
        <input type = "text" onChange={(e)=>{setName(e.target.value)}}/>
        <button onClick = {addName}>Add</button>
        </>
    );
}