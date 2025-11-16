import React from "react";

export default function NumberGenerator(){
    let generatedNum = Math.floor(Math.random()*1000) + 1;
    return generatedNum;   
}