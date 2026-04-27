'use client'

import {useEffect, useState} from "react"
import styles from '@/app/floor-styles.module.css'
import SecondFloor from "./second-floor";
import FirstFloor from "./first-floor";
import ThirdFloor from "./third-floor";

export default function FloorControl() {
    const [currentFloor, setCurrentFloor] = useState('first');
    const [userInput, setUserInput] = useState('');
    const [roomInfo, setRoomInfo] = useState({
        word: undefined,
        desc: undefined,
        roomName: undefined
    })
    const [passedRooms, setPassedRooms] = useState([])
    useEffect( ()=> {
        let fetch = () => {
            try {
                let rooms = JSON.parse(localStorage.getItem('passedRooms'))
                if (rooms) {
                    setPassedRooms(rooms)
                }
            } catch (e) {
                console.log(e.message)
            }
        }
        fetch()
    }, [])
    console.log(passedRooms)
    let handleFloorChange = (floor) => {
        setCurrentFloor(floor)
        setRoomInfo({...roomInfo, word:undefined, desc:undefined, roomName:undefined});
        setUserInput('')
    }
    let roomPass = (roomName) => {
        passedRooms.push(roomName);
        let passedRoomsJson = JSON.stringify(passedRooms);
        localStorage.setItem('passedRooms', passedRoomsJson);
        setPassedRooms([...passedRooms])
    }
    let handleRoomClick = (word, desc, roomName) => {
        setRoomInfo({...roomInfo, word:word, desc:desc, roomName:roomName})
        setUserInput('')
    }
    let checkRoomWord = (e) => {
        setUserInput(e.target.value)
        let userInput = e.target.value;
        if (roomInfo.word === userInput) {
            alert("Молодец!");
            roomPass(roomInfo.roomName);
            setUserInput('')
        }
    }
    return (
        <div className={styles.interface}>
            <div className={styles.upperMenu}>
                <div className={styles.floorButtons}>
                    <button className={styles.floorButton} onClick={()=>handleFloorChange('first')} >Этаж 1</button>
                    <button className={styles.floorButton} onClick={()=>handleFloorChange('second')}>Этаж 2</button>
                    <button className={styles.floorButton} onClick={()=>handleFloorChange('third')}>Этаж 3</button>
                </div>
                <div className={styles.textDiv}>
                    <h2>
                        {currentFloor === 'first' && 'Первый этаж'}
                        {currentFloor === 'second' && 'Второй этаж'}
                        {currentFloor === 'third' && 'Третий этаж'}
                    </h2>

                </div>

            </div>
            <div className={styles.floorContainer}>
                {currentFloor === 'first' && <FirstFloor passedRooms={passedRooms} onRoomClick={handleRoomClick}></FirstFloor>}
                {currentFloor === 'second' && <SecondFloor passedRooms={passedRooms} onRoomClick={handleRoomClick}></SecondFloor>}
                {currentFloor === 'third' && <ThirdFloor passedRooms={passedRooms} onRoomClick={handleRoomClick}></ThirdFloor>}
            </div>
            <div className={styles.footerMenu}>
                <div className={styles.textDiv}>
                    <h3>
                        Кабинет {roomInfo.roomName || 'не выбран'}
                    </h3>
                    <p>
                        {roomInfo.desc}
                    </p>
                </div>
                <div className={styles.inputDiv}>
                    <label>Слово {roomInfo.roomName} кабинета:
                        <input value={userInput} className={styles.wordInput} placeholder="Слово..." onChange={(e)=>checkRoomWord(e)}/>
                    </label>
                </div>
            </div>
        </div>
    )
}