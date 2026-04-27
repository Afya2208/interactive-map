'use client'

import stylesCss from '../floor-styles.module.css'
import {useEffect, useState} from "react";
export default function Room({passedRooms, width, height, color, children, word, desc, roomName, onRoomClick}) {
    let handleClick = () => {
        onRoomClick(word, desc, roomName)
    }
    if (passedRooms) {
        const isPassed = passedRooms.includes(roomName);
        if (isPassed) {
            color = 'green'
        }
    }
    let styles = {
        textAlign: 'center',
        display: 'inline',
        fontSize: '180%',
        color: 'white',
        justifySelf: 'center',
        alignSelf: 'center',
        margin: "5% 5% 5% 5%",
        width: width,
        height: height, 
        cursor: 'pointer',
        backgroundColor: color
    }
    return (
        <div onClick={handleClick} style={{...styles}}  >
            {children}
        </div>
    )
}