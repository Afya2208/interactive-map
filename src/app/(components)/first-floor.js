'use client'
import styles from '@/app/floor-styles.module.css'
import Room from './room'

export default function FirstFloor({onRoomClick, passedRooms}) {
    let handleRoomClick = (word, desc, roomName) => {
        onRoomClick(word, desc, roomName);
    }
    return (
            <div className={`${styles.firstFloor} ${styles.floorDiv}`}>
                <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово1"} roomName={"11"} desc={"Описание1"}
                color={"red"} width={'75%'} height={'90%'}>11</Room>
                <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово2"} roomName={"12"} desc={"Описание2"}
                      color={"yellow"} width={'75%'} height={'90%'}>12</Room>
                <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово3"} roomName={"13"} desc={"Описание3"}
                      color={"pink"} width={'75%'} height={'90%'}>13</Room>
                 <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово4"} roomName={"14"} desc={"Описание4"}
                color={"purple"} width={'75%'} height={'90%'}>14</Room>
            </div>
    )
}