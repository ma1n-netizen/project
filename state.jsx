"use client";

import { useState } from "react";


export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
          <p>Чашек кофе сегодня: {count}</p>
          <button onClick={() => setCount(count + 1)}>Ещё одну</button>
        </div>
       );
     }





     const list = document.querySelector("#list");
     let tasks = [];

     function render() {
        list.innerHTML = "";
        for (const task of tasks) {
          const li = document.createElement("li");
          li.textContent = task.text;
          if (task.done) li.classList.add("done");
          list.append(li);
     }
     
     
