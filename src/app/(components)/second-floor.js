'use client'
import styles from '@/app/floor-styles.module.css'
import Room from './room'

export default function SecondFloor({onRoomClick, passedRooms}) {
    let handleRoomClick = (word, desc, roomName) => {
        onRoomClick(word, desc, roomName);
    }
    return (
        <div className={`${styles.secondFloor} ${styles.floorDiv}`}>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово1"} roomName={"21"} desc={"Описание1"}
                  color={"red"} width={'75%'} height={'90%'}>21</Room>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово2"} roomName={"22"} desc={"Описание2"}
                  color={"yellow"} width={'75%'} height={'90%'}>22</Room>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово3"} roomName={"23"} desc={"Описание3"}
                  color={"pink"} width={'75%'} height={'90%'}>23</Room>
            <Room passedRooms={passedRooms} onRoomClick={handleRoomClick} word={"Слово4"} roomName={"24"} desc={"Описание4"}
                  color={"purple"} width={'75%'} height={'90%'}>24</Room>
        </div>
    )
}