import{ useContext } from "react";
import { AuthContext } from "../App";

export default function Profile(){
    const { username } = useContext(AuthContext);
    return(
        <div>
            <h1>Its your profile,{username}</h1>
        </div>
    )
}