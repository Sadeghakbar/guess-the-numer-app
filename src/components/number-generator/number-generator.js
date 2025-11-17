import React from "react";

export default function NumberGenerator({level}){
    return Math.floor(Math.random()*level) + 1;
}