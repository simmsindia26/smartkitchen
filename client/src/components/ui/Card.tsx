import type { ReactNode } from "react";

interface Props{

    children:ReactNode

}

const Card=({children}:Props)=>{

    return(

        <div
        className="
        bg-white
        rounded-3xl
        shadow-md
        p-6
        "
        >

            {children}

        </div>

    )

}

export default Card;